import * as THREE           from 'https://esm.sh/three@0.170.0';
import { OrbitControls }    from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader }       from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';

function init_viewer(container) {
    if (container.dataset.initialized === 'true') {
        return;
    }
    container.dataset.initialized = 'true';

    const glb_file_url = container.getAttribute('glb-file');
    if (!glb_file_url) {
        return;
    }

    // scene initialization
    const scene         = new THREE.Scene();

    // camera initialization
    const width     = Math.max(container.clientWidth,  1);
    const height    = Math.max(container.clientHeight, 1);
    const camera    = new THREE.PerspectiveCamera(
        50,
        width / height,
        0.1,
        2000
    );

    // render initialization
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // orbitcontrols initialization
    const controls              = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping      = true;
    controls.autoRotate         = true;
    controls.autoRotateSpeed    = 1.5;

    // lights initialization
    scene.add(new THREE.DirectionalLight(0xffffff, 2.0));
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 2.0));

    const loader = new GLTFLoader();
    loader.load(
        glb_file_url,
        (gltf) => {
            const model = gltf.scene;
            scene.add(model);

            const box       = new THREE.Box3().setFromObject(model);
            const center    = box.getCenter(new THREE.Vector3());
            const size      = box.getSize(new THREE.Vector3());

            model.position.sub(center);
            controls.target.set(0, 0, 0);

            const maximumDimension  = Math.max(size.x, size.y, size.z) || 1;
            const fov               = THREE.MathUtils.degToRad(camera.fov);
            const distance          = (
                (maximumDimension / 2) / Math.tan(fov / 2) * 1.6
            );

            camera.position.set(
                distance * 0.75,
                distance * 0.75,
                distance * 0.75
            );
            camera.near = Math.max(0.01, maximumDimension / 100);
            camera.far  = maximumDimension * 10;
            camera.updateProjectionMatrix();

            controls.update();
        },
        undefined,
        (err) => {
            container.innerHTML = `<p style="color:#f87171;padding:1rem;">Failed to load 3D model: ${err.message}</p>`;
        }
    );

    function handleResize() {
        if (!container.clientWidth || !container.clientHeight) {
            return;
        }

        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();

        renderer.setSize(container.clientWidth, container.clientHeight);
    }

    new ResizeObserver(handleResize).observe(container);
    window.addEventListener('resize', handleResize);

    function animate() {
        requestAnimationFrame(animate);

        controls.update();

        renderer.render(scene, camera);
    }
    animate();
}

function init_all_viewers() {
    document.querySelectorAll('[glb-viewer]').forEach(init_viewer);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init_all_viewers);
} else {
    init_all_viewers();
}
