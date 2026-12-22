import Matter from "matter-js";

const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;

const GRAVITY = 1.9;
const SPAWN_INTERVAL_MS = 140;
const MAX_SPAWN_MS = 4500;
const WALL_THICKNESS = 400;
const WALL_HEIGHT = 6000;
const DECOR_SPACING = 105;
const LINK_SPACING = 150;
const MIN_DECOR = 9;
const RIGHT_TILT = 1.1;
const RIGHT_TORQUE = 0.004;
const RIGHT_SPEED = 2;
const MAX_STEP_MS = 32;
const CLICK_SLOP = 6;

type Pointer = {
  id: number;
  chip: HTMLElement;
  constraint: Matter.Constraint;
  startX: number;
  startY: number;
  moved: boolean;
};

function spreadIndexes(total: number, limit: number): Set<number> {
  const keep = new Set<number>();
  for (let i = 0; i < limit; i += 1) keep.add(Math.floor((i * total) / limit));
  return keep;
}

function spreadSlots(chips: HTMLElement[], width: number): number[] {
  const order = chips.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const total = order.reduce((sum, index) => sum + chips[index].offsetWidth, 0);
  const gap = Math.max(width - total, 0) / order.length;
  const scale = width / Math.max(total, width);
  const slots: number[] = [];
  let cursor = gap / 2;
  order.forEach((index) => {
    const w = chips[index].offsetWidth;
    slots[index] = (cursor + w / 2 + (Math.random() - 0.5) * gap * 0.5) * scale;
    cursor += w + gap;
  });
  return slots;
}

export function startPlayground(root: HTMLElement, list: HTMLUListElement): () => void {
  const allChips = Array.from(list.children) as HTMLElement[];
  let width = root.clientWidth;
  let height = 0;

  const extras = allChips.filter((chip) => chip.dataset.kind !== "link");
  const wanted = Math.min(Math.max(Math.round(width / DECOR_SPACING), MIN_DECOR), extras.length);
  const keep = spreadIndexes(extras.length, wanted);
  extras.forEach((chip, index) => {
    chip.hidden = !keep.has(index);
  });

  const copies = allChips.filter((chip) => chip.dataset.kind === "link" && "copy" in chip.dataset);
  const baseLinks = allChips.length - extras.length - copies.length;
  const wantedCopies = Math.min(Math.max(Math.round(width / LINK_SPACING) - baseLinks, 0), copies.length);
  copies.forEach((chip, index) => {
    chip.hidden = index >= wantedCopies;
  });

  root.classList.add("is-live");
  height = root.clientHeight;

  const chips = allChips.filter((chip) => !chip.hidden);
  const slots = spreadSlots(chips, width);
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = GRAVITY;

  const bodies = chips.map((chip, index) => {
    const w = chip.offsetWidth;
    const h = chip.offsetHeight;
    const x = Math.min(Math.max(slots[index], w / 2), width - w / 2);
    return Bodies.rectangle(x, -h, w, h, {
      chamfer: { radius: h / 2 },
      restitution: 0.06,
      friction: 0.5,
      frictionAir: 0.008,
      density: 0.022,
      angle: (Math.random() - 0.5) * 1.2,
      sleepThreshold: 45,
    });
  });

  let walls: Matter.Body[] = [];
  const buildWalls = () => {
    if (walls.length) Composite.remove(engine.world, walls);
    const options = { isStatic: true, friction: 0.5, restitution: 0.1 };
    walls = [
      Bodies.rectangle(width / 2, height + WALL_THICKNESS / 2, width * 3, WALL_THICKNESS, options),
      Bodies.rectangle(-WALL_THICKNESS / 2, height - WALL_HEIGHT / 2, WALL_THICKNESS, WALL_HEIGHT, options),
      Bodies.rectangle(
        width + WALL_THICKNESS / 2,
        height - WALL_HEIGHT / 2,
        WALL_THICKNESS,
        WALL_HEIGHT,
        options,
      ),
    ];
    Composite.add(engine.world, walls);
  };
  buildWalls();

  const spawned = new Set<number>();
  const timers: number[] = [];
  bodies.forEach((body, index) => {
    timers.push(
      window.setTimeout(
        () => {
          spawned.add(index);
          Composite.add(engine.world, body);
          wake();
        },
        index * Math.min(SPAWN_INTERVAL_MS, MAX_SPAWN_MS / chips.length) + 250,
      ),
    );
  });

  const draw = () => {
    spawned.forEach((index) => {
      const body = bodies[index];
      const chip = chips[index];
      const x = body.position.x - chip.offsetWidth / 2;
      const y = body.position.y - chip.offsetHeight / 2;
      chip.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${body.angle.toFixed(4)}rad)`;
    });
  };

  let raf = 0;
  let last = 0;
  let visible = true;
  const pointers = new Map<number, Pointer>();

  const rightBodies = () => {
    const held = new Set(Array.from(pointers.values(), (pointer) => pointer.constraint.bodyB));
    spawned.forEach((index) => {
      const body = bodies[index];
      if (chips[index].dataset.kind !== "link" || held.has(body) || body.speed > RIGHT_SPEED) return;
      const tilt = Math.atan2(Math.sin(body.angle), Math.cos(body.angle));
      if (Math.abs(tilt) < RIGHT_TILT) return;
      Sleeping.set(body, false);
      Body.setAngularVelocity(body, body.angularVelocity - Math.sign(tilt) * RIGHT_TORQUE);
    });
  };

  const frame = (now: number) => {
    raf = 0;
    const step = Math.min(now - last, MAX_STEP_MS);
    last = now;
    rightBodies();
    Engine.update(engine, step);
    draw();
    const settled =
      spawned.size === bodies.length && pointers.size === 0 && bodies.every((body) => body.isSleeping);
    if (visible && !settled) raf = window.requestAnimationFrame(frame);
  };

  function wake() {
    if (raf || !visible) return;
    last = performance.now();
    raf = window.requestAnimationFrame(frame);
  }

  const localPoint = (event: PointerEvent) => {
    const rect = root.getBoundingClientRect();
    return {
      x: Math.min(Math.max(event.clientX - rect.left, 0), width),
      y: Math.min(Math.max(event.clientY - rect.top, 0), height),
    };
  };

  const onPointerDown = (event: PointerEvent) => {
    const chip = (event.target as Element).closest("li") as HTMLElement | null;
    if (!chip) return;
    const index = chips.indexOf(chip);
    if (index < 0 || !spawned.has(index)) return;
    event.preventDefault();
    const body = bodies[index];
    const point = localPoint(event);
    const dx = point.x - body.position.x;
    const dy = point.y - body.position.y;
    const cos = Math.cos(body.angle);
    const sin = Math.sin(body.angle);
    Sleeping.set(body, false);
    const constraint = Constraint.create({
      pointA: point,
      bodyB: body,
      pointB: { x: dx * cos + dy * sin, y: -dx * sin + dy * cos },
      stiffness: 0.26,
      damping: 0.16,
      length: 0,
    });
    Composite.add(engine.world, constraint);
    pointers.set(event.pointerId, {
      id: event.pointerId,
      chip,
      constraint,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    });
    chip.classList.add("is-drag");
    chip.setPointerCapture(event.pointerId);
    wake();
  };

  const onPointerMove = (event: PointerEvent) => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    if (Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) > CLICK_SLOP) {
      pointer.moved = true;
    }
    const point = localPoint(event);
    pointer.constraint.pointA = point;
    const body = pointer.constraint.bodyB;
    if (body) Sleeping.set(body, false);
    wake();
  };

  const onPointerEnd = (event: PointerEvent) => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    Composite.remove(engine.world, pointer.constraint);
    pointer.chip.classList.remove("is-drag");
    pointers.delete(event.pointerId);
    if (event.type === "pointerup" && !pointer.moved) pointer.chip.querySelector("a")?.click();
    wake();
  };

  const onDragStart = (event: DragEvent) => event.preventDefault();

  list.addEventListener("dragstart", onDragStart);
  list.addEventListener("pointerdown", onPointerDown);
  list.addEventListener("pointermove", onPointerMove);
  list.addEventListener("pointerup", onPointerEnd);
  list.addEventListener("pointercancel", onPointerEnd);

  const resizeObserver = new ResizeObserver(() => {
    const nextWidth = root.clientWidth;
    const nextHeight = root.clientHeight;
    if (nextWidth === width && nextHeight === height) return;
    width = nextWidth;
    height = nextHeight;
    buildWalls();
    bodies.forEach((body, index) => {
      if (!spawned.has(index)) return;
      const half = chips[index].offsetWidth / 2;
      const x = Math.min(Math.max(body.position.x, half), width - half);
      const y = Math.min(body.position.y, height - chips[index].offsetHeight / 2);
      Body.setPosition(body, { x, y });
      Sleeping.set(body, false);
    });
    wake();
  });
  resizeObserver.observe(root);

  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    if (visible) wake();
  });
  visibilityObserver.observe(root);

  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    if (raf) window.cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    list.removeEventListener("dragstart", onDragStart);
    list.removeEventListener("pointerdown", onPointerDown);
    list.removeEventListener("pointermove", onPointerMove);
    list.removeEventListener("pointerup", onPointerEnd);
    list.removeEventListener("pointercancel", onPointerEnd);
    Composite.clear(engine.world, false);
    Engine.clear(engine);
    allChips.forEach((chip) => {
      chip.hidden = false;
      chip.style.transform = "";
      chip.classList.remove("is-drag");
    });
    root.classList.remove("is-live");
  };
}
