import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

const CARD_TOP_OFFSET = 108;
const ANCHOR_Y = 18;
const CARD_BORDER_PX = 2;
const EYELET_INSET_X = 36 + CARD_BORDER_PX;
const EYELET_INSET_Y = 15 + CARD_BORDER_PX;
const REST_ANGLE = -2.2;
const PENDULUM_LEN = 260;

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const softClamp = (val, limit) => {
  if (Math.abs(val) <= limit) return val;
  const excess = Math.abs(val) - limit;
  return Math.sign(val) * (limit + Math.tanh(excess / 120) * 58);
};

function SparkleStar({ className, size = 18, color = '#c2500a', delay = 0, duration = 4.2 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      initial={{ opacity: 0, scale: 0.4, rotate: -15 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.path
        d="M12 1.5C12.7 7.2 16.8 11.3 22.5 12C16.8 12.7 12.7 16.8 12 22.5C11.3 16.8 7.2 12.7 1.5 12C7.2 11.3 11.3 7.2 12 1.5Z"
        fill={color}
        animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.72, 1, 0.72], rotate: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration, delay, ease: 'easeInOut' }}
        style={{ transformOrigin: '12px 12px' }}
      />
    </motion.svg>
  );
}

function AcademicEmblem() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="8"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(244,210,145,0.45)"
        strokeWidth="1.2"
      />
      <path
        d="M18 7.5L26 11.5V18.8C26 23.3 22.4 26.8 18 28.5C13.6 26.8 10 23.3 10 18.8V11.5L18 7.5Z"
        stroke="#f3cf8a"
        strokeWidth="1.4"
        fill="rgba(243,207,138,0.1)"
      />
      <path
        d="M13.5 16.8C15.2 15.8 16.8 15.8 18 16.9C19.2 15.8 20.8 15.8 22.5 16.8V21.5C20.8 20.6 19.2 20.6 18 21.6C16.8 20.6 15.2 20.6 13.5 21.5V16.8Z"
        stroke="#fff7e8"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="12.6" r="1.35" fill="#e58a3c" />
    </svg>
  );
}

export default function HangingIdCard() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const leftPathRef = useRef(null);
  const rightPathRef = useRef(null);
  const leftKnotRef = useRef(null);
  const rightKnotRef = useRef(null);
  const anchorDotRef = useRef(null);
  const anchorRingRef = useRef(null);

  const isInView = useInView(stageRef, { once: true, amount: 0.25 });
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const cardX = useMotionValue(0);
  const cardY = useMotionValue(prefersReducedMotion ? 0 : -190);
  const cardRotate = useMotionValue(prefersReducedMotion ? REST_ANGLE : 5);
  const cardOpacity = useMotionValue(prefersReducedMotion ? 1 : 0);
  const dragLift = useMotionValue(0);

  // Dynamic shadow responds smoothly to card horizontal offset, tilt, and drag lift
  const dynamicShadow = useTransform(
    [cardX, cardRotate, dragLift],
    ([latestX, latestRot, lift]) => {
      const sx = clamp(-latestX * 0.08 - latestRot * 0.6, -18, 18);
      const sy = 22 + lift * 10;
      const blur = 34 + lift * 14;
      const alpha = 0.23 + lift * 0.06;
      return `${sx.toFixed(1)}px ${sy.toFixed(1)}px ${blur.toFixed(1)}px -10px rgba(18, 20, 28, ${alpha.toFixed(2)}), 0 4px 14px -4px rgba(18, 20, 28, 0.12)`;
    }
  );

  // Geometry measured from DOM so SVG strings stay mathematically locked at all screen sizes
  const geomRef = useRef({
    stageW: 400,
    stageH: 560,
    cardW: 290,
    cardH: 416,
    anchorX: 200,
    anchorY: ANCHOR_Y,
    restCenterX: 200,
    restCenterY: CARD_TOP_OFFSET + 208,
    baseLenL: 160,
    baseLenR: 160,
  });

  // Physics state stored in a ref so the 60fps loop causes zero React re-renders
  const physRef = useRef({
    x: 0,
    y: prefersReducedMotion ? 0 : -190,
    vx: 0,
    vy: 0,
    angle: prefersReducedMotion ? REST_ANGLE : 5,
    omega: 0,
    dragging: false,
    pointerId: null,
    entered: Boolean(prefersReducedMotion),
    enterTime: 0,
    startClientX: 0,
    startClientY: 0,
    startCardX: 0,
    startCardY: 0,
    targetX: 0,
    targetY: 0,
    grabOffsetX: 0,
    history: [],
    idleTime: 0,
  });

  const updateStrings = (tx, ty, rotDeg) => {
    const g = geomRef.current;
    const rad = (rotDeg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const cx = g.restCenterX + tx;
    const cy = g.restCenterY + ty;

    const lxL = -g.cardW / 2 + EYELET_INSET_X;
    const lxR = g.cardW / 2 - EYELET_INSET_X;
    const ly = -g.cardH / 2 + EYELET_INSET_Y;

    const leftX = cx + lxL * cos - ly * sin;
    const leftY = cy + lxL * sin + ly * cos;
    const rightX = cx + lxR * cos - ly * sin;
    const rightY = cy + lxR * sin + ly * cos;

    const buildPath = (ex, ey, restLen) => {
      const dx = ex - g.anchorX;
      const dy = ey - g.anchorY;
      const dist = Math.hypot(dx, dy);
      const slack = dist < restLen ? Math.min(46, (restLen - dist) * 0.65) : 0;
      if (slack > 0.6) {
        const mx = (g.anchorX + ex) / 2;
        const my = (g.anchorY + ey) / 2 + slack;
        return `M ${g.anchorX.toFixed(2)} ${g.anchorY.toFixed(2)} Q ${mx.toFixed(2)} ${my.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
      }
      return `M ${g.anchorX.toFixed(2)} ${g.anchorY.toFixed(2)} L ${ex.toFixed(2)} ${ey.toFixed(2)}`;
    };

    if (leftPathRef.current) {
      leftPathRef.current.setAttribute('d', buildPath(leftX, leftY, g.baseLenL));
    }
    if (rightPathRef.current) {
      rightPathRef.current.setAttribute('d', buildPath(rightX, rightY, g.baseLenR));
    }
    if (leftKnotRef.current) {
      leftKnotRef.current.setAttribute('cx', leftX.toFixed(2));
      leftKnotRef.current.setAttribute('cy', leftY.toFixed(2));
    }
    if (rightKnotRef.current) {
      rightKnotRef.current.setAttribute('cx', rightX.toFixed(2));
      rightKnotRef.current.setAttribute('cy', rightY.toFixed(2));
    }
    if (anchorDotRef.current) {
      anchorDotRef.current.setAttribute('cx', g.anchorX.toFixed(2));
      anchorDotRef.current.setAttribute('cy', g.anchorY.toFixed(2));
    }
    if (anchorRingRef.current) {
      anchorRingRef.current.setAttribute('cx', g.anchorX.toFixed(2));
      anchorRingRef.current.setAttribute('cy', g.anchorY.toFixed(2));
    }
  };

  // Measure stage & card geometry on mount and resize
  useEffect(() => {
    const measure = () => {
      if (!stageRef.current || !cardRef.current) return;
      const stageW = stageRef.current.clientWidth || 400;
      const stageH = stageRef.current.clientHeight || 560;
      const cardW = cardRef.current.offsetWidth || 290;
      const cardH = cardRef.current.offsetHeight || 416;

      const anchorX = stageW / 2;
      const anchorY = ANCHOR_Y;
      const restCenterX = stageW / 2;
      const restCenterY = CARD_TOP_OFFSET + cardH / 2;

      const lxL = -cardW / 2 + EYELET_INSET_X;
      const lxR = cardW / 2 - EYELET_INSET_X;
      const ly = -cardH / 2 + EYELET_INSET_Y;

      const baseLenL = Math.hypot(restCenterX + lxL - anchorX, restCenterY + ly - anchorY);
      const baseLenR = Math.hypot(restCenterX + lxR - anchorX, restCenterY + ly - anchorY);

      geomRef.current = {
        stageW,
        stageH,
        cardW,
        cardH,
        anchorX,
        anchorY,
        restCenterX,
        restCenterY,
        baseLenL,
        baseLenR,
      };

      const p = physRef.current;
      updateStrings(p.x, p.y, p.angle);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (cardRef.current) ro.observe(cardRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Trigger natural drop + pendulum swing sequence once the About section enters the viewport
  useEffect(() => {
    if (!isInView) return;
    const p = physRef.current;
    if (p.entered) return;

    p.entered = true;
    p.enterTime = performance.now();

    if (prefersReducedMotion) {
      p.x = 0;
      p.y = 0;
      p.vx = 0;
      p.vy = 0;
      p.angle = REST_ANGLE;
      p.omega = 0;
      cardX.set(0);
      cardY.set(0);
      cardRotate.set(REST_ANGLE);
      cardOpacity.set(1);
      updateStrings(0, 0, REST_ANGLE);
      return;
    }

    // 1. Enter from above, drop gently into hanging tension, swing left then right, damp naturally
    p.x = -12;
    p.y = -185;
    p.vx = -155; // initial gentle leftward swing
    p.vy = 70;   // gentle downward release velocity
    p.angle = 3.2; // slight clockwise tilt matching leftward motion
    p.omega = 38;
  }, [isInView, prefersReducedMotion, cardX, cardY, cardRotate, cardOpacity]);

  // Real-time 60fps damped pendulum + spring physics simulation
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const p = physRef.current;

      if (!p.entered) {
        updateStrings(p.x, p.y, p.angle);
        rafId = requestAnimationFrame(step);
        return;
      }

      // Smoothly reveal opacity during entrance drop
      const currentOpacity = cardOpacity.get();
      if (currentOpacity < 1) {
        const nextOpacity = Math.min(1, currentOpacity + dt * 3.2);
        cardOpacity.set(nextOpacity);
      }

      if (p.dragging) {
        dragLift.set(Math.min(1, dragLift.get() + dt * 8));
        // Smooth follow toward pointer target
        const follow = 1 - Math.exp(-28 * dt);
        const prevX = p.x;
        const prevY = p.y;
        p.x += (p.targetX - p.x) * follow;
        p.y += (p.targetY - p.y) * follow;

        const instVx = dt > 0 ? (p.x - prevX) / dt : 0;
        const instVy = dt > 0 ? (p.y - prevY) / dt : 0;
        p.vx = p.vx * 0.65 + instVx * 0.35;
        p.vy = p.vy * 0.65 + instVy * 0.35;

        // Combine pendulum thread alignment + velocity lag + grab-point torque
        const pendulumTilt =
          REST_ANGLE - (Math.atan2(p.x, PENDULUM_LEN + 20) * 180) / Math.PI * 0.72;
        const velocityTilt = clamp(p.vx * 0.014, -14, 14);
        const grabTorque = clamp((p.grabOffsetX * clamp(p.vy, -400, 400)) / 9000, -7, 7);
        const desiredAngle = clamp(pendulumTilt + velocityTilt + grabTorque, -34, 34);

        const prevAngle = p.angle;
        p.angle += (desiredAngle - p.angle) * (1 - Math.exp(-15 * dt));
        p.omega = dt > 0 ? (p.angle - prevAngle) / dt : 0;
      } else {
        if (dragLift.get() > 0) {
          dragLift.set(Math.max(0, dragLift.get() - dt * 6));
        }
        p.idleTime += dt;

        // Subtle continuous organic air-current pendulum sway (respects reduced motion)
        const idleAngleOffset = prefersReducedMotion
          ? 0
          : Math.sin(p.idleTime * 0.95) * 0.85 + Math.sin(p.idleTime * 1.52 + 0.8) * 0.35;
        const idleXOffset = prefersReducedMotion
          ? 0
          : -Math.sin((idleAngleOffset * Math.PI) / 180) * (PENDULUM_LEN * 0.95);
        const idleYOffset = prefersReducedMotion
          ? 0
          : (1 - Math.cos((idleAngleOffset * Math.PI) / 180)) * 22;

        // Damped spring-pendulum physics:
        // Horizontal swing is lightly damped for graceful pendulum left-right oscillation.
        // Vertical axis is nearly critically damped so the card settles without cartoonish bounce.
        const kX = 24;
        const cX = 2.45;
        const kY = 44;
        const cY = 11.2;

        const ax = -kX * (p.x - idleXOffset) - cX * p.vx;
        const ay = -kY * (p.y - idleYOffset) - cY * p.vy;

        p.vx += ax * dt;
        p.vy += ay * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // Coupled pendulum rotation: left displacement (x < 0) tilts clockwise (+deg)
        const pendulumTargetAngle =
          REST_ANGLE +
          idleAngleOffset -
          ((Math.atan2(p.x, PENDULUM_LEN) * 180) / Math.PI) * 0.82 -
          clamp(ax * 0.0085, -7, 7);

        const kTheta = 34;
        const cTheta = 3.1;
        const alpha = kTheta * (pendulumTargetAngle - p.angle) - cTheta * p.omega;

        p.omega += alpha * dt;
        p.angle += p.omega * dt;
      }

      cardX.set(p.x);
      cardY.set(p.y);
      cardRotate.set(p.angle);
      updateStrings(p.x, p.y, p.angle);

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, cardX, cardY, cardRotate, cardOpacity]);

  const handlePointerDown = (e) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const p = physRef.current;

    e.currentTarget.setPointerCapture(e.pointerId);

    const rect = cardRef.current?.getBoundingClientRect();
    const grabOffsetX = rect ? e.clientX - (rect.left + rect.width / 2) : 0;

    p.entered = true;
    p.dragging = true;
    p.pointerId = e.pointerId;
    p.startClientX = e.clientX;
    p.startClientY = e.clientY;
    p.startCardX = p.x;
    p.startCardY = p.y;
    p.targetX = p.x;
    p.targetY = p.y;
    p.grabOffsetX = grabOffsetX;
    p.history = [{ x: p.x, y: p.y, t: performance.now() }];

    setIsDragging(true);
    setHasInteracted(true);
  };

  const handlePointerMove = (e) => {
    const p = physRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;

    const rawX = p.startCardX + (e.clientX - p.startClientX);
    const rawY = p.startCardY + (e.clientY - p.startClientY);

    p.targetX = softClamp(rawX, 210);
    p.targetY = clamp(softClamp(rawY, 175), -130, 215);

    const now = performance.now();
    p.history.push({ x: p.targetX, y: p.targetY, t: now });
    // Keep last ~90ms of samples for natural throw velocity
    while (p.history.length > 2 && now - p.history[0].t > 90) {
      p.history.shift();
    }
  };

  const releasePointer = (e) => {
    const p = physRef.current;
    if (!p.dragging || p.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Calculate release velocity from recent pointer trail
    const now = performance.now();
    let releaseVx = p.vx;
    let releaseVy = p.vy;

    if (p.history.length >= 2) {
      const oldest = p.history[0];
      const newest = p.history[p.history.length - 1];
      const elapsed = Math.max((newest.t - oldest.t) / 1000, 0.016);
      // Only apply flick velocity if pointer was moving right before release
      if (now - newest.t < 80) {
        releaseVx = (newest.x - oldest.x) / elapsed;
        releaseVy = (newest.y - oldest.y) / elapsed;
      } else {
        releaseVx *= 0.25;
        releaseVy *= 0.25;
      }
    }

    p.vx = clamp(releaseVx, -920, 920);
    p.vy = clamp(releaseVy, -760, 760);
    p.omega = clamp(p.omega - p.vx * 0.14, -155, 155);
    p.dragging = false;
    p.pointerId = null;
    p.history = [];

    setIsDragging(false);
  };

  return (
    <div
      ref={stageRef}
      className="relative mx-auto w-full max-w-[420px] h-[596px] sm:h-[622px] select-none overflow-visible"
    >
      {/* Subtle editorial dashed orbital arc behind card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 540"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <path
          d="M 48 168 C 20 278, 36 420, 124 494"
          stroke="#c2500a"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <path
          d="M 358 184 C 384 294, 364 426, 286 492"
          stroke="#12141c"
          strokeOpacity="0.14"
          strokeWidth="1.25"
          strokeDasharray="3 7"
          strokeLinecap="round"
        />
        <circle cx="52" cy="154" r="3" fill="#c2500a" fillOpacity="0.35" />
        <circle cx="354" cy="442" r="2.5" fill="#12141c" fillOpacity="0.22" />
      </svg>

      {/* Animated decorative stars around the hanging portrait */}
      <SparkleStar
        size={22}
        color="#c2500a"
        delay={0.25}
        duration={4.6}
        className="absolute top-[86px] left-[18px] sm:left-[26px] z-10"
      />
      <SparkleStar
        size={13}
        color="#12141c"
        delay={0.6}
        duration={3.8}
        className="absolute top-[132px] left-[42px] sm:left-[52px] z-10"
      />
      <SparkleStar
        size={20}
        color="#d97724"
        delay={0.4}
        duration={5.1}
        className="absolute top-[118px] right-[18px] sm:right-[24px] z-10"
      />
      <SparkleStar
        size={15}
        color="#c2500a"
        delay={0.85}
        duration={4.3}
        className="absolute bottom-[98px] left-[12px] sm:left-[18px] z-10"
      />
      <SparkleStar
        size={24}
        color="#12141c"
        delay={0.55}
        duration={4.9}
        className="absolute bottom-[74px] right-[14px] sm:right-[20px] z-10"
      />
      <SparkleStar
        size={11}
        color="#c2500a"
        delay={1.1}
        duration={3.6}
        className="absolute bottom-[122px] right-[38px] sm:right-[46px] z-10"
      />

      {/* Dynamic SVG Hanging Strings (pixel-locked to top pin and card eyelets) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-20"
      >
        {/* Top suspension wall pin / mount */}
        <circle
          ref={anchorRingRef}
          cx="200"
          cy={ANCHOR_Y}
          r="9"
          fill="#f4f2ee"
          stroke="#12141c"
          strokeWidth="1.5"
        />
        <circle
          ref={anchorDotRef}
          cx="200"
          cy={ANCHOR_Y}
          r="3.5"
          fill="#c2500a"
        />

        {/* Thin black hanging threads */}
        <path
          ref={leftPathRef}
          d=""
          fill="none"
          stroke="#151821"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          ref={rightPathRef}
          d=""
          fill="none"
          stroke="#151821"
          strokeWidth="1.65"
          strokeLinecap="round"
        />

        {/* Thread clasp knots right at the card eyelets */}
        <circle ref={leftKnotRef} cx="0" cy="0" r="2.7" fill="#151821" />
        <circle ref={rightKnotRef} cx="0" cy="0" r="2.7" fill="#151821" />
      </svg>

      {/* Hanging SRM University-AP Student ID Card */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10"
        style={{ top: `${CARD_TOP_OFFSET}px` }}
      >
        <motion.div
          ref={cardRef}
          role="region"
          aria-label="Interactive hanging SRM University-AP student portfolio ID card for Lakshmi Pravallika Kattamuri. Drag and release to swing."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={releasePointer}
          onPointerCancel={releasePointer}
          style={{
            x: cardX,
            y: cardY,
            rotate: cardRotate,
            opacity: cardOpacity,
            boxShadow: dynamicShadow,
            transformOrigin: '50% 50%',
            touchAction: 'none',
          }}
          className={`relative w-[274px] sm:w-[294px] rounded-[18px] border-2 border-ink bg-[#fcfaf6] p-2.5 will-change-transform transition-colors ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Twin metallic suspension eyelets matching EYELET_INSET_X / EYELET_INSET_Y */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[15px] left-[36px] -translate-x-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#e6dfd4] border-[1.6px] border-ink/85 shadow-inner z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[15px] right-[36px] translate-x-1/2 -translate-y-1/2 w-[11px] h-[11px] rounded-full bg-[#e6dfd4] border-[1.6px] border-ink/85 shadow-inner z-20"
          />

          {/* Subtle center lanyard slot recess */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[15px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-[5px] rounded-full bg-ink/10 border border-ink/20"
          />

          {/* Inner professionally printed university ID card */}
          <div className="relative mt-3.5 rounded-[12px] border border-ink/12 bg-white overflow-hidden">
            {/* Subtle top-right light reflection sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-[#ede6d8]/25 z-10"
            />

            {/* University Header Band */}
            <div className="relative bg-[#172438] text-white px-3.5 py-2.5 flex items-center gap-2.5">
              <AcademicEmblem />
              <div className="min-w-0 leading-tight">
                <p className="text-[12.5px] sm:text-[13px] font-bold tracking-[0.06em] uppercase text-white">
                  SRM University-AP
                </p>
                <p className="text-[9px] tracking-[0.14em] uppercase text-[#e8d9be]/90 mt-0.5 truncate">
                  Amaravati, Andhra Pradesh
                </p>
              </div>
              {/* Subtle warm gold/orange university accent bar */}
              <div className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#c2500a] via-[#e2953a] to-[#c2500a]" />
            </div>

            {/* Portrait Photo Container */}
            <div className="px-4 pt-3.5 pb-3 text-center">
              <div className="relative mx-auto w-[144px] sm:w-[154px] aspect-[4/4.45] rounded-[11px] p-[3px] bg-gradient-to-b from-[#d8cfc0] to-[#ece6dc] shadow-sm">
                <div className="relative w-full h-full rounded-[8px] overflow-hidden bg-[#f4f3f1] border border-ink/10">
                  <img
                    src="/media/id-photo.jpg"
                    alt="Portrait of Lakshmi Pravallika Kattamuri"
                    draggable={false}
                    className="w-full h-full object-cover object-top pointer-events-none select-none"
                  />
                </div>
              </div>

              {/* Student Name & Program */}
              <div className="mt-3">
                <h3 className="text-[14.5px] sm:text-[15.5px] font-bold text-ink leading-snug tracking-tight">
                  Lakshmi Pravallika Kattamuri
                </h3>
                <p className="mt-1 text-[10.5px] sm:text-[11px] font-medium text-[#172438]/80 leading-snug px-1">
                  B.Tech – Computer Science and Engineering (AI &amp; ML)
                </p>
              </div>

              {/* Academic Year & Location Grid */}
              <div className="mt-3 pt-2.5 border-t border-ink/10 grid grid-cols-2 gap-2 text-left">
                <div className="bg-[#f8f6f2] rounded-lg px-2.5 py-1.5 border border-ink/5">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                    Academic Year
                  </p>
                  <p className="text-[10.5px] font-bold text-ink mt-0.5">2026–2027</p>
                </div>
                <div className="bg-[#f8f6f2] rounded-lg px-2.5 py-1.5 border border-ink/5">
                  <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                    Location
                  </p>
                  <p className="text-[10.5px] font-bold text-ink mt-0.5 truncate">
                    Amaravati, AP
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle portfolio-themed card footer */}
            <div className="bg-[#f4efe7] border-t border-ink/8 px-3 py-1.5 flex items-center justify-between">
              <span className="text-[8px] font-semibold uppercase tracking-[0.18em] text-[#172438]/65">
                Student Portfolio Card
              </span>
              <span className="inline-flex items-center gap-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-accent">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                AI &amp; ML
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle tactile interaction hint below card */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: hasInteracted ? 0 : 0.72, y: 0 }}
        animate={{ opacity: hasInteracted ? 0 : 0.72 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[11px] font-medium tracking-[0.16em] uppercase text-ink/45 whitespace-nowrap"
      >
        <span className="w-4 h-[1px] bg-accent/60" />
        <span>Drag &amp; release card</span>
        <span className="w-4 h-[1px] bg-accent/60" />
      </motion.div>
    </div>
  );
}
