import * as THREE           from 'https://esm.sh/three@0.170.0';
import { GLTFLoader }       from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls }    from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment }  from 'https://esm.sh/three@0.170.0/examples/jsm/environments/RoomEnvironment.js';

function createAxisLabel(text, colorHex) {
    const canvas    = document.createElement('canvas');
    canvas.width    = 64;
    canvas.height   = 64;

    const context           = canvas.getContext('2d');
    context.font            = 'bold 40px sans-serif';
    context.textAlign       = 'center';
    context.textBaseline    = 'middle';
    context.fillStyle       = colorHex;
    context.fillText(text, 32, 34);

    const texture       = new THREE.CanvasTexture(canvas);
    texture.colorSpace  = THREE.SRGBColorSpace;

    const material      = new THREE.SpriteMaterial(
        { map: texture, depthTest: false }
    );

    const sprite        = new THREE.Sprite(material);
    sprite.scale.set(0.42, 0.42, 1);

    return sprite;
}

function createGizmo() {
    const gizmoScene    = new THREE.Scene();

    const halfExtent    = 1.55; // orthographic half-frustum (~3.1 units across)
    const gizmoCamera   = new THREE.OrthographicCamera(
        -halfExtent,
        +halfExtent,
        +halfExtent,
        -halfExtent,
        0.1,
        20
    );

    const axes = [
        {
            direction: new THREE.Vector3(1, 0, 0),
            color: 0xef4444,
            css: '#ef4444',
            label: 'X'
        },
        {
            direction: new THREE.Vector3(0, 1, 0),
            color: 0x22c55e,
            css: '#22c55e',
            label: 'Y'
        },
        {
            direction: new THREE.Vector3(0, 0, 1),
            color: 0x3b82f6,
            css: '#3b82f6',
            label: 'Z'
        },
    ];

    const headLength    = 0.240;
    const headRadius    = 0.120;
    const shaftLength   = 0.680;
    const shaftRadius   = 0.034;

    const upAxis        = new THREE.Vector3(0, 1, 0);
    for (const axis of axes) {
        const group         = new THREE.Group();
        const quaternion    = new THREE.Quaternion().setFromUnitVectors(
            upAxis, axis.direction
        );

        // create axis head
        const headGeometry  = new THREE.ConeGeometry(
            headRadius, headLength, 16
        );
        headGeometry.translate(0, shaftLength + headLength / 2, 0);

        const headMaterial  = new THREE.MeshBasicMaterial(
            { color: axis.color }
        );

        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.quaternion.copy(quaternion);
        group.add(head);

        // create axis label
        const label = createAxisLabel(axis.label, axis.css);
        label.position.copy(axis.direction).multiplyScalar(
            shaftLength + headLength + 0.20
        );
        group.add(label);

        // create axis shaft
        const shaftGeometry = new THREE.CylinderGeometry(
            shaftRadius, shaftRadius, shaftLength, 16
        );
        shaftGeometry.translate(0, shaftLength / 2, 0);

        const shaftMaterial = new THREE.MeshBasicMaterial(
            { color: axis.color }
        );

        const shaft = new THREE.Mesh(shaftGeometry, shaftMaterial);
        shaft.quaternion.copy(quaternion);
        group.add(shaft);

        gizmoScene.add(group);
    }

    const hub = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x9ca3af })
    );
    gizmoScene.add(hub);

    return { gizmoCamera, gizmoScene };
}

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
    const scene = new THREE.Scene();

    // camera initialization
    const width     = Math.max(container.clientWidth,  1);
    const height    = Math.max(container.clientHeight, 1);
    const camera    = new THREE.PerspectiveCamera(
        50,
        width / height,
        0.1,
        2000
    );

    // renderer initialization
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.00;
    renderer.autoClear = false;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);

    const environmentTexture = pmremGenerator.fromScene(
        new RoomEnvironment(), 0.04
    ).texture;
    scene.environment           = environmentTexture;
    scene.environmentIntensity  = 0.25;


    // CAD coordinate gizmo
    const { gizmoCamera, gizmoScene } = createGizmo();
    const gizmoSize     = 96; // CSS pixels in bottom-left corner
    const gizmoMargin   =  5; // CSS pixels from bottom and left edges

    // orbitcontrols initialization
    const controls              = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping      = true;
    controls.enablePan          = false;
    controls.autoRotate         = true;
    controls.autoRotateSpeed    = 1.5;
    controls.target.set(0, 0, 0);
    controls.update();

    // lights initialization
    const cameraLight = new THREE.DirectionalLight(0xffffff, 1.25);
    scene.add(cameraLight);

    const loader = new GLTFLoader();
    loader.load(
        glb_file_url,
        (gltf) => {
            const model = gltf.scene;
            scene.add(model);

            model.traverse((child) => {
                if (!child.isMesh || !child.material) {
                    return;
                }

                const materials = Array.isArray(child.material)
                    ? child.material
                    : [child.material];

                materials.forEach((material) => {
                    if (material.color) {
                        material.color.r = Math.max(material.color.r, 0.10);
                        material.color.g = Math.max(material.color.g, 0.10);
                        material.color.b = Math.max(material.color.b, 0.10);
                    }

                    if ('envMapIntensity' in material) {
                        material.envMapIntensity = 1.0;
                    }

                    material.needsUpdate = true;
                });
            });

            // sync size and aspect ratio
            const clientWidth   = Math.max(container.clientWidth,  1);
            const clientHeight  = Math.max(container.clientHeight, 1);
            camera.aspect       = clientWidth / clientHeight;
            renderer.setSize(clientWidth, clientHeight);

            // center model at world origin (0, 0, 0)
            model.updateMatrixWorld(true);
            const box       = new THREE.Box3().setFromObject(model);
            const center    = box.getCenter(new THREE.Vector3());
            const size      = box.getSize(new THREE.Vector3());

            model.position.sub(center);
            model.updateMatrixWorld(true);
            controls.target.set(0, 0, 0);

            // Fit model across full canvas width and height
            const vFov  = THREE.MathUtils.degToRad(camera.fov);
            const vFit  = (size.y / 2) / Math.tan(vFov / 2);

            const hFov  = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
            const hFit  = ((Math.max(size.x, size.z) / 2) / Math.tan(hFov / 2));

            const distance  = Math.max(vFit, hFit, 0.1) * 1.45;

            const viewDirection = new THREE.Vector3(
                0.75, 0.75, 0.75
            ).normalize();
            camera.position.copy(viewDirection).multiplyScalar(distance);

            const maximumDimension  = Math.max(size.x, size.y, size.z) || 1;
            camera.near             = Math.max(0.01, maximumDimension / 100);
            camera.far              = Math.max(2000, maximumDimension * 10);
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

    function renderGizmo() {
        const direction = new THREE.Vector3();
        camera.getWorldDirection(direction);
        gizmoCamera.position.copy(direction).negate().multiplyScalar(5);
        gizmoCamera.up.copy(camera.up);
        gizmoCamera.lookAt(0, 0, 0);
        gizmoCamera.updateProjectionMatrix();

        const pixelRatio    = renderer.getPixelRatio();
        const pixelSize     = Math.round(gizmoSize   * pixelRatio);
        const pixelMargin   = Math.round(gizmoMargin * pixelRatio);
        renderer.clearDepth();
        renderer.setScissorTest(true);
        renderer.setViewport(pixelMargin, pixelMargin, pixelSize, pixelSize);
        renderer.setScissor(pixelMargin, pixelMargin, pixelSize, pixelSize);
        renderer.render(gizmoScene, gizmoCamera);
        renderer.setScissorTest(false);

        const clientWidth   = renderer.domElement.clientWidth;
        const clientHeight  = renderer.domElement.clientHeight;
        renderer.setViewport(
            0,
            0,
            Math.round(clientWidth  * pixelRatio),
            Math.round(clientHeight * pixelRatio)
        );
    }

    function animate() {
        requestAnimationFrame(animate);

        controls.update();
        cameraLight.position.copy(camera.position);

        renderer.clear();
        renderer.render(scene, camera);
        renderGizmo();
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
