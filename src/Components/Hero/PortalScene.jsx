import { useEffect, useRef } from "react";
import {
    AmbientLight, NeutralToneMapping, CapsuleGeometry, Color, DirectionalLight, Group, Mesh, MeshPhysicalMaterial,
    PerspectiveCamera, PMREMGenerator, PointLight, Scene, SRGBColorSpace, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * WebGL scene for the Bracket Portal (lazy chunk). Plain three.js with named imports so
 * the bundle only carries what it uses (the 3D chunk budget is 250 KB gzipped).
 *
 * Each chevron = two capsule "ceramic" arms in the official colours; on tier 2 each arm also
 * gets a transmissive glass shell. Each chevron hinges on its outer vertex.
 * Scroll progress: 0–.15 headline out · .15–.55 brackets swing open · .55–.8 camera passes through.
 */
const A = 1.25, DX = A * 0.8, DY = A * 0.65, R = 0.2;
const HALF_H = Math.tan((15 * Math.PI) / 180) * 9; // half view height at z = 0 for fov 30 / camera z 9
const clampPx = (min, v, max) => Math.min(max, Math.max(min, v));
const COLORS = { red: "#EA4335", blue: "#4285F4", green: "#34A853", yellow: "#FBBC04" };
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);

function buildChevron(side, glass, disposables) {
    const g = new Group();
    const s = side === "left" ? 1 : -1;
    const ends = [[s * DX, DY], [s * DX, -DY]];
    const cols = side === "left" ? [COLORS.red, COLORS.blue] : [COLORS.green, COLORS.yellow];
    ends.forEach(([x, y], i) => {
        const len = Math.hypot(x, y);
        const arm = new Group();
        arm.position.set(x / 2, y / 2, 0);
        arm.rotation.z = Math.atan2(y, x) - Math.PI / 2;
        const coreGeo = new CapsuleGeometry(R, len, 10, 28);
        const coreMat = new MeshPhysicalMaterial({ color: new Color(cols[i]), roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1, emissive: new Color(cols[i]), emissiveIntensity: 0.12 });
        arm.add(new Mesh(coreGeo, coreMat));
        disposables.push(coreGeo, coreMat);
        if (glass) {
            const shellGeo = new CapsuleGeometry(R * 1.24, len, 12, 32);
            const shellMat = new MeshPhysicalMaterial({
                transmission: 1, thickness: 0.35, roughness: 0.05, ior: 1.42, color: 0xffffff,
                attenuationColor: new Color("#dfe6f2"), attenuationDistance: 2.4, specularIntensity: 1,
            });
            arm.add(new Mesh(shellGeo, shellMat));
            disposables.push(shellGeo, shellMat);
        }
        g.add(arm);
    });
    return g;
}

export default function PortalScene({ tier, progress, pointer, active, onReady, onFail }) {
    const host = useRef(null);
    const activeRef = useRef(active);
    const api = useRef({});
    activeRef.current = active;

    useEffect(() => {
        const el = host.current;
        if (!el) return;
        let renderer;
        try {
            renderer = new WebGLRenderer({ antialias: tier === 2, alpha: true, powerPreference: "high-performance" });
        } catch {
            onFail?.();
            return;
        }
        const disposables = [];
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tier === 2 ? 1.5 : 1.25));
        renderer.outputColorSpace = SRGBColorSpace;
        renderer.toneMapping = NeutralToneMapping;
        renderer.toneMappingExposure = 1.0;
        renderer.setClearColor(0x000000, 0);
        el.appendChild(renderer.domElement);

        const scene = new Scene();
        const pm = new PMREMGenerator(renderer);
        const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environment = env;

        const camera = new PerspectiveCamera(30, 1, 0.1, 60);
        camera.position.set(0, 0, 9);

        scene.add(new AmbientLight(0xffffff, 0.55));
        const key = new DirectionalLight(0xffffff, 1.6);
        key.position.set(-4, 5, 6);
        scene.add(key);
        const lightCols = tier === 2 ? [COLORS.blue, COLORS.red, COLORS.yellow, COLORS.green] : [COLORS.blue, COLORS.red];
        const lights = lightCols.map((c) => { const l = new PointLight(new Color(c), 18, 9, 1.6); scene.add(l); return l; });

        const root = new Group();
        const left = buildChevron("left", tier === 2, disposables);
        const right = buildChevron("right", tier === 2, disposables);
        root.add(left, right);
        scene.add(root);

        const size = { w: 1, h: 1 };
        const resize = () => {
            size.w = Math.max(1, el.clientWidth); size.h = Math.max(1, el.clientHeight);
            renderer.setSize(size.w, size.h, false);
            renderer.domElement.style.width = "100%"; renderer.domElement.style.height = "100%";
            camera.aspect = size.w / size.h;
            camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        const t0 = performance.now();
        const tilt = { x: 0, y: 0 };
        const fps = { frames: 0, start: performance.now(), low: 0, failed: false };
        let raf = 0, last = performance.now(), readyFired = false;

        const frame = (now) => {
            raf = requestAnimationFrame(frame);
            if (!activeRef.current) { last = now; return; }
            const dt = Math.min(0.05, (now - last) / 1000); last = now;
            const p = progress.current || 0;
            // Same phases as the CSS layers in BracketPortal: open 0.12–0.6, pass 0.45–0.95.
            const o = ease(clamp01((p - 0.12) / 0.48));
            const c = ease(clamp01((p - 0.45) / 0.5));
            // Match the CSS poster exactly: same gap and door width in pixels (see portal.css).
            const aspect = size.w / size.h;
            const phone = size.w <= 760;
            const pxToWorld = (HALF_H * aspect) / (size.w / 2);
            const gapPx = phone ? 0.14 * size.w : clampPx(190, 0.22 * size.w, 330);
            const doorPx = phone ? 0.25 * size.w : clampPx(150, 0.19 * size.w, 300);
            const k = (doorPx * 0.69 * pxToWorld) / DX;
            const g = (gapPx * pxToWorld) / k;
            const intro = ease(clamp01((now - t0) / 900));
            const time = (now - t0) / 1000;

            // Part a little and turn the inner tips toward the camera (max ~32°), so each bracket stays a
            // readable chevron; then the camera flies through and the pair sweeps past on both sides.
            const spread = o * 0.7 + c * 0.9;
            left.position.set(-(g + DX) - spread, 0, c * 1.2);
            right.position.set(g + DX + spread, 0, c * 1.2);
            left.rotation.y = -o * 0.56;
            right.rotation.y = o * 0.56;
            left.rotation.z = c * 0.12;
            right.rotation.z = -c * 0.12;

            const pt = pointer.current || { x: 0, y: 0 };
            tilt.x += (pt.y * 0.14 - tilt.x) * Math.min(1, dt * 4);
            tilt.y += (pt.x * 0.14 - tilt.y) * Math.min(1, dt * 4);
            root.rotation.set(tilt.x * (1 - o), tilt.y * (1 - o), 0);
            root.scale.setScalar(k * (0.92 + 0.08 * intro));
            root.position.y = (phone ? HALF_H * 0.5 : -HALF_H * 0.02) + Math.sin(time * 0.8) * 0.03 * (1 - o);

            camera.position.z = 9 - c * 8.4;
            camera.position.y = -c * 0.25;
            const orbit = time * (Math.PI * 2 / 20);
            lights.forEach((l, i) => { const a = orbit + i * Math.PI / 2; const r = 3.2 * (1 - o * 0.55); l.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.7, -1.5 + o); l.intensity = 18 + o * 22; });

            renderer.render(scene, camera);
            if (!readyFired) { readyFired = true; onReady?.(); }

            // Performance guard: step down a tier if the device cannot keep up.
            fps.frames++;
            if (document.hidden || now - fps.start > 2500) { fps.frames = 0; fps.start = now; }
            else if (now - fps.start > 1000) {
                const rate = (fps.frames * 1000) / (now - fps.start);
                fps.low = rate < (tier === 2 ? 40 : 28) ? fps.low + 1 : 0;
                fps.frames = 0; fps.start = now;
                if (fps.low >= 3 && !fps.failed) { fps.failed = true; onFail?.(); }
            }
        };
        raf = requestAnimationFrame(frame);

        const lost = (e) => { e.preventDefault(); onFail?.(); };
        renderer.domElement.addEventListener("webglcontextlost", lost);
        api.current = { renderer };

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            renderer.domElement.removeEventListener("webglcontextlost", lost);
            disposables.forEach((d) => d.dispose());
            env.dispose(); pm.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
        // tier change rebuilds the scene; callbacks are stable enough for this component's lifetime
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tier]);

    return <div ref={host} style={{ position: "absolute", inset: 0 }} />;
}
