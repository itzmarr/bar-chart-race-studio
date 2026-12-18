await ba.session.reset({width: 540, height: 960, fps: 24});

const scene = C.scene;
scene.render.engine = 'CYCLES';
scene.cycles.samples = 16;
scene.cycles.device = 'CPU';
scene.cycles.use_denoising = true;
scene.render.resolution_x = 540;
scene.render.resolution_y = 960;
scene.render.resolution_percentage = 100;
scene.render.fps = 24;
scene.frame_start = 1;
scene.frame_end = 72;

const world = D.worlds.new('World');
world.use_nodes = true;
world.node_tree.nodes.get('Background').inputs[0].default_value = [0.01, 0.02, 0.05, 1];
world.node_tree.nodes.get('Background').inputs[1].default_value = 0.6;
scene.world = world;

function material(name, color, roughness, metallic) {
  const m = D.materials.new(name);
  m.use_nodes = true;
  const bsdf = m.node_tree.nodes.get('Principled BSDF');
  bsdf.inputs['Base Color'].default_value = color;
  bsdf.inputs['Roughness'].default_value = roughness;
  bsdf.inputs['Metallic'].default_value = metallic;
  return m;
}

bpy.ops.mesh.primitive_plane_add({size: 14, location: [0, 0, 0]});
const floor = C.object;
floor.name = 'Floor';
floor.data.materials.append(material('FloorMat', [0.03, 0.05, 0.09, 1], 0.35, 0.1));

bpy.ops.mesh.primitive_uv_sphere_add({radius: 1.05, location: [0, 0, 1.6]});
const hero = C.object;
hero.name = 'Hero';
hero.data.materials.append(material('HeroMat', [0.95, 0.18, 0.45, 1], 0.12, 0.05));

bpy.ops.mesh.primitive_torus_add({major_radius: 1.75, minor_radius: 0.16, location: [0, 0, 1.6], rotation: [1.1, 0, 0]});
const ring = C.object;
ring.name = 'Ring';
ring.data.materials.append(material('RingMat', [0.05, 0.85, 0.8, 1], 0.15, 0.65));

for (let i = 0; i < 5; i++) {
  const a = i * Math.PI * 2 / 5;
  bpy.ops.mesh.primitive_cube_add({size: 0.42, location: [Math.cos(a) * 2.5, Math.sin(a) * 2.5, 0.7 + (i % 2) * 0.5]});
  const cube = C.object;
  cube.name = 'Cube' + i;
  cube.rotation_euler = [0.4, 0.4, a];
  cube.data.materials.append(material('CubeMat' + i, [1.0, 0.62, 0.08, 1], 0.25, 0.3));
}

const keyData = D.lights.new('Key', 'POINT');
keyData.energy = 900;
keyData.shadow_soft_size = 1.2;
const key = D.objects.new('Key', keyData);
scene.collection.objects.link(key);
key.location = [3.5, -4, 5.5];

const fillData = D.lights.new('Fill', 'POINT');
fillData.energy = 350;
fillData.color = [0.4, 0.8, 1.0];
const fill = D.objects.new('Fill', fillData);
scene.collection.objects.link(fill);
fill.location = [-4, -2, 3];

const cam = D.objects.new('Camera', D.cameras.new('Camera'));
scene.collection.objects.link(cam);
cam.location = [0, -8.2, 3.0];
cam.rotation_euler = [1.28, 0, 0];
cam.data.lens = 38;
scene.camera = cam;

hero.location = [0, 0, 1.35];
hero.keyframe_insert({data_path: 'location', frame: 1});
hero.location = [0, 0, 2.0];
hero.keyframe_insert({data_path: 'location', frame: 36});
hero.location = [0, 0, 1.35];
hero.keyframe_insert({data_path: 'location', frame: 72});

ring.rotation_euler = [1.1, 0, 0];
ring.keyframe_insert({data_path: 'rotation_euler', frame: 1});
ring.rotation_euler = [1.1, 0, 6.28318];
ring.keyframe_insert({data_path: 'rotation_euler', frame: 72});

C.view_layer.update();
return {objects: Array.from(scene.objects).map(o => o.name), frames: [scene.frame_start, scene.frame_end]};
