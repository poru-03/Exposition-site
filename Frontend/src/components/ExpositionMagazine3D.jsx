import { useEffect, useRef } from "react";
import * as THREE from "three";
import magazineCoverUrl from "../assets/magazine-cover.png";

export default function ExpositionMagazine3D() {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    scene.add(new THREE.AmbientLight(0xffffff, 0.25));
    const key = new THREE.DirectionalLight(0xdcb789, 2.4);
    key.position.set(-4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 1.35);
    rim.position.set(6, 2, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xb08b5d, 18, 40);
    fill.position.set(3, -3, 5);
    scene.add(fill);

    const coverTexture = new THREE.TextureLoader().load(magazineCoverUrl);
    coverTexture.colorSpace = THREE.SRGBColorSpace;
    coverTexture.anisotropy = 8;

    const width = 3.0;
    const height = 4.22;
    const depth = 0.42;

    const coverMaterial = new THREE.MeshBasicMaterial({
      map: coverTexture,
      toneMapped: false,
    });
    const shineMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uStrength: { value: prefersReducedMotion ? 0 : 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uStrength;

        float easeInOut(float t) {
          return t * t * (3.0 - 2.0 * t);
        }

        void main() {
          float duration = 7.0;
          float halfDuration = duration * 0.5;
          float cycleTime = mod(uTime, duration);
          float halfProgress = cycleTime / halfDuration;
          float cssProgress = halfProgress <= 1.0
            ? easeInOut(halfProgress)
            : easeInOut(2.0 - halfProgress);

          float backgroundWidth = 2.8;
          float backgroundPosition = mix(1.3, -0.3, cssProgress);
          float backgroundOffset = (1.0 - backgroundWidth) * backgroundPosition;

          vec2 imageSize = vec2(backgroundWidth, 1.0);
          vec2 imagePoint = vec2(vUv.x - backgroundOffset, 1.0 - vUv.y);
          vec2 center = imageSize * 0.5;
          vec2 gradientDirection = vec2(sin(radians(105.0)), -cos(radians(105.0)));

          float start = 10000.0;
          float end = -10000.0;
          vec2 corners[4];
          corners[0] = vec2(0.0, 0.0);
          corners[1] = vec2(imageSize.x, 0.0);
          corners[2] = vec2(0.0, imageSize.y);
          corners[3] = imageSize;

          for (int i = 0; i < 4; i++) {
            float projectedCorner = dot(corners[i] - center, gradientDirection);
            start = min(start, projectedCorner);
            end = max(end, projectedCorner);
          }

          float projected = dot(imagePoint - center, gradientDirection);
          float stopPosition = clamp((projected - start) / (end - start), 0.0, 1.0);
          float alpha = 0.0;

          if (stopPosition < 0.30 || stopPosition > 0.66) {
            alpha = 0.0;
          } else if (stopPosition < 0.46) {
            alpha = mix(0.0, 0.14, (stopPosition - 0.30) / 0.16);
          } else if (stopPosition < 0.50) {
            alpha = mix(0.14, 0.28, (stopPosition - 0.46) / 0.04);
          } else {
            alpha = mix(0.28, 0.0, (stopPosition - 0.50) / 0.16);
          }

          alpha *= uStrength;
          gl_FragColor = vec4(0.969, 0.925, 0.788, alpha);
        }
      `,
    });
    const backMaterial = new THREE.MeshStandardMaterial({
      color: 0x0d0d0d,
      roughness: 0.6,
      metalness: 0.3,
    });
    const spineMaterial = new THREE.MeshStandardMaterial({
      color: 0x977244,
      roughness: 0.3,
      metalness: 0.85,
    });
    const pageMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8d1bf,
      roughness: 0.88,
      metalness: 0,
    });

    const magazine = new THREE.Mesh(
      new THREE.BoxGeometry(width, height, depth),
      [pageMaterial, spineMaterial, pageMaterial, pageMaterial, coverMaterial, backMaterial]
    );
    magazine.rotation.set(0.14, -0.45, 0);
    scene.add(magazine);

    const shine = new THREE.Mesh(new THREE.PlaneGeometry(width, height), shineMaterial);
    shine.position.z = depth / 2 + 0.008;
    shine.renderOrder = 2;
    magazine.add(shine);

    const resize = () => {
      const currentWidth = el.clientWidth;
      const currentHeight = el.clientHeight;
      renderer.setSize(currentWidth, currentHeight);
      camera.aspect = currentWidth / currentHeight;
      camera.updateProjectionMatrix();
    };

    resize();
    window.addEventListener("resize", resize);

    const startedAt = performance.now();
    let raf = 0;
    const loop = () => {
      const time = (performance.now() - startedAt) / 1000;
      if (!prefersReducedMotion) {
        shineMaterial.uniforms.uTime.value = time;
        magazine.rotation.x = 0.14 + Math.sin(time * 0.54) * 0.035;
        magazine.rotation.y = -0.45 + Math.sin(time * 0.48) * 0.07;
        magazine.position.y = Math.sin(time * 0.8) * 0.12;
        magazine.rotation.z = Math.sin(time * 0.5) * 0.02;
      } else {
        magazine.rotation.set(0.14, -0.45, 0);
        magazine.position.y = 0;
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      coverTexture.dispose();
      coverMaterial.dispose();
      shineMaterial.dispose();
      backMaterial.dispose();
      spineMaterial.dispose();
      pageMaterial.dispose();
      shine.geometry.dispose();
      magazine.geometry.dispose();
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mount} className="w-full h-full" />;
}
