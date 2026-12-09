"""Render looping 3D props with transparent background.
Usage: blender -b -P blender_props.py -- <coin|dollar|arrow> <outdir> [frames=72] [res=384] [samples=24]
"""
import bpy, sys, math, os

argv = sys.argv[sys.argv.index('--') + 1:]
prop, outdir = argv[0], argv[1]
FRAMES = int(argv[2]) if len(argv) > 2 else 72
RES = int(argv[3]) if len(argv) > 3 else 384
SAMPLES = int(argv[4]) if len(argv) > 4 else 24

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.frame_start, sc.frame_end = 1, FRAMES
sc.render.fps = 60
sc.render.resolution_x = sc.render.resolution_y = RES
sc.render.resolution_percentage = 100
sc.render.film_transparent = True
sc.render.image_settings.file_format = 'PNG'
sc.render.image_settings.color_mode = 'RGBA'
sc.render.image_settings.compression = 6
sc.render.filepath = os.path.join(outdir, 'f_')
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'

engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
use_cycles = os.environ.get('USE_CYCLES') == '1'
if not use_cycles:
    sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
    try:
        sc.eevee.taa_render_samples = SAMPLES
    except Exception:
        pass
else:
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
print('ENGINE', sc.render.engine, 'available', engines)


def mat(name, color, metal=0.0, rough=0.5, emit=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = color
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if emit:
        for k in ('Emission Color', 'Emission'):
            if k in b.inputs:
                b.inputs[k].default_value = color if k == 'Emission Color' else b.inputs[k].default_value
        if 'Emission Strength' in b.inputs:
            b.inputs['Emission Strength'].default_value = emit
    return m


GOLD = mat('gold', (1.0, 0.77, 0.34, 1), metal=1.0, rough=0.16)
RED = mat('red', (1.0, 0.18, 0.25, 1), metal=0.2, rough=0.3)
GREEN = mat('green', (0.1, 0.9, 0.55, 1), metal=0.2, rough=0.3)

# --- world: dark but with bright softboxes for metal reflections
w = bpy.data.worlds.new('w')
sc.world = w
w.use_nodes = True
nt = w.node_tree
bg = nt.nodes['Background']
tc = nt.nodes.new('ShaderNodeTexCoord')
sp = nt.nodes.new('ShaderNodeSeparateXYZ')
mr = nt.nodes.new('ShaderNodeMapRange')
mr.inputs['From Min'].default_value = -1
mr.inputs['From Max'].default_value = 1
cr = nt.nodes.new('ShaderNodeValToRGB')
cr.color_ramp.elements[0].position = 0.0
cr.color_ramp.elements[0].color = (0.28, 0.17, 0.08, 1)
e = cr.color_ramp.elements.new(0.55)
e.color = (1.0, 0.88, 0.62, 1)
cr.color_ramp.elements[-1].position = 1.0
cr.color_ramp.elements[-1].color = (1.0, 1.0, 1.0, 1)
nt.links.new(tc.outputs['Generated'], sp.inputs['Vector'])
nt.links.new(sp.outputs['Z'], mr.inputs['Value'])
nt.links.new(mr.outputs['Result'], cr.inputs['Fac'])
nt.links.new(cr.outputs['Color'], bg.inputs['Color'])
bg.inputs['Strength'].default_value = 1.5


def softbox(loc, rot, size, strength):
    bpy.ops.mesh.primitive_plane_add(size=size, location=loc, rotation=rot)
    o = bpy.context.object
    m = bpy.data.materials.new('sb')
    m.use_nodes = True
    n = m.node_tree.nodes
    n.clear()
    e = n.new('ShaderNodeEmission')
    e.inputs['Strength'].default_value = strength
    out = n.new('ShaderNodeOutputMaterial')
    m.node_tree.links.new(e.outputs[0], out.inputs[0])
    o.data.materials.append(m)
    o.visible_camera = False  # keep reflections but hide the card from camera


softbox((-4, -3, 3), (math.radians(60), 0, math.radians(-40)), 5, 7)
softbox((4, -2, 2), (math.radians(70), 0, math.radians(35)), 4, 5)
softbox((0, 3, 4), (math.radians(-110), 0, 0), 6, 3)
softbox((0, -5, 4.5), (math.radians(-60), 0, 0), 5, 4)

bpy.ops.object.light_add(type='AREA', location=(2.5, -4, 4))
L = bpy.context.object
L.data.energy = 600
L.data.size = 4
L.rotation_euler = (math.radians(55), 0, math.radians(25))

# --- camera
bpy.ops.object.camera_add(location=(0, -7.5, 0))
cam = bpy.context.object
cam.rotation_euler = (math.radians(90), 0, 0)
cam.data.lens = 60
sc.camera = cam

root = bpy.data.objects.new('root', None)
sc.collection.objects.link(root)


def parent(o):
    o.parent = root


def spin(axis_idx, turns, tilt=None):
    root.rotation_mode = 'XYZ'
    for fr, t in ((1, 0.0), (FRAMES + 1, 1.0)):
        sc.frame_set(fr)
        r = [0.0, 0.0, 0.0]
        if tilt:
            r = list(tilt)
        r[axis_idx] = (tilt[axis_idx] if tilt else 0) + t * turns * 2 * math.pi
        root.rotation_euler = r
        root.keyframe_insert('rotation_euler', frame=fr)
    for fc in root.animation_data.action.fcurves if hasattr(root.animation_data.action, 'fcurves') else []:
        for kp in fc.keyframe_points:
            kp.interpolation = 'LINEAR'


def smooth(o):
    for p in o.data.polygons:
        p.use_smooth = True


def bevel(o, w=0.03, seg=3):
    m = o.modifiers.new('bv', 'BEVEL')
    m.width = w
    m.segments = seg


def text_obj(s, size, depth, material):
    bpy.ops.object.text_add()
    t = bpy.context.object
    t.data.body = s
    t.data.size = size
    t.data.extrude = depth
    t.data.bevel_depth = depth * 0.12
    t.data.align_x = 'CENTER'
    t.data.align_y = 'CENTER'
    t.data.font = bpy.data.fonts.load('C:/Windows/Fonts/arialbd.ttf') if os.path.exists('C:/Windows/Fonts/arialbd.ttf') else t.data.font
    t.data.materials.append(material)
    return t


if prop == 'coin':
    bpy.ops.mesh.primitive_cylinder_add(radius=1.6, depth=0.28, vertices=96)
    c = bpy.context.object
    c.rotation_euler = (math.radians(90), 0, 0)
    c.data.materials.append(GOLD)
    bevel(c, 0.07, 4)
    smooth(c)
    parent(c)
    # raised rim
    bpy.ops.mesh.primitive_torus_add(major_radius=1.38, minor_radius=0.07, major_segments=96, minor_segments=16)
    rm = bpy.context.object
    rm.rotation_euler = (math.radians(90), 0, 0)
    rm.location = (0, -0.14, 0)
    rm.data.materials.append(GOLD)
    smooth(rm)
    parent(rm)
    rm2 = rm.copy(); rm2.data = rm.data; sc.collection.objects.link(rm2); rm2.location = (0, 0.14, 0); parent(rm2)
    t = text_obj('$', 2.9, 0.12, GOLD)
    t.rotation_euler = (math.radians(90), 0, 0)
    t.location = (0, -0.17, 0)
    parent(t)
    t2 = text_obj('$', 2.9, 0.12, GOLD)
    t2.rotation_euler = (math.radians(90), 0, math.radians(180))
    t2.location = (0, 0.17, 0)
    parent(t2)
    spin(2, 1, tilt=(math.radians(-14), 0, 0))
elif prop == 'dollar':
    t = text_obj('$', 4.2, 0.45, GREEN)
    t.rotation_euler = (math.radians(90), 0, 0)
    parent(t)
    spin(2, 1, tilt=(0, 0, 0))
elif prop == 'arrow':
    bpy.ops.mesh.primitive_cone_add(radius1=1.5, radius2=0, depth=1.8, vertices=4, location=(0, 0, 1.1))
    h = bpy.context.object
    h.rotation_euler = (0, 0, math.radians(45))
    h.scale = (1, 0.45, 1)
    h.data.materials.append(RED); bevel(h, 0.05); smooth(h); parent(h)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.6))
    s = bpy.context.object
    s.scale = (0.7, 0.45, 1.6)
    s.data.materials.append(RED); bevel(s, 0.08); smooth(s); parent(s)
    spin(2, 1, tilt=(0, 0, 0))

os.makedirs(outdir, exist_ok=True)
bpy.ops.render.render(animation=True)
print('DONE', prop, FRAMES)
