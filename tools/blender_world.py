"""Full 3D world: one continuous camera flying through 26 stations. Text-free (Remotion overlays captions/graphics).
Usage: blender -b -P blender_world.py -- <outdir> <startFrame60> <endFrame60> [step=2] [res_x=1920] [samples=48] [engine=CYCLES|EEVEE]
Frames are numbered at 60 fps; step=2 renders every 2nd (30 fps 3D, duplicated by Remotion).
Files: <outdir>/w_<frame60 padded 6>.png
"""
import bpy, sys, math, os, json, random, re

argv = sys.argv[sys.argv.index('--') + 1:]
OUT = argv[0]
F0, F1 = int(argv[1]), int(argv[2])
STEP = int(argv[3]) if len(argv) > 3 else 2
RX = int(argv[4]) if len(argv) > 4 else 1920
SAMPLES = int(argv[5]) if len(argv) > 5 else 48
ENGINE = argv[6] if len(argv) > 6 else 'CYCLES'
RY = RX * 9 // 16

HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(HERE, '..', 'src', 'timeline.json')))
SCENES = TL['scenes']
N = len(SCENES)
SP = 34.0  # station spacing along X

ACC = [(1.0, 0.77, 0.2), (0.25, 0.55, 1.0), (0.12, 0.9, 0.6), (1.0, 0.25, 0.35), (0.6, 0.4, 1.0)]

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.resolution_x, sc.render.resolution_y = RX, RY
sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = 'PNG'
sc.render.image_settings.compression = 4
sc.view_settings.view_transform = 'Standard'
if ENGINE == 'CYCLES':
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    if os.environ.get('GPU'):
        prefs = bpy.context.preferences.addons['cycles'].preferences
        for kind in ('OPTIX', 'CUDA'):
            try:
                prefs.compute_device_type = kind
                prefs.get_devices()
                gpus = [d for d in prefs.devices if d.type == kind]
                if gpus:
                    for d in prefs.devices:
                        d.use = d.type == kind
                    sc.cycles.device = 'GPU'
                    print('USING GPU', kind, [d.name for d in gpus], flush=True)
                    break
            except Exception as e:
                print('gpu', kind, e, flush=True)
    sc.cycles.samples = SAMPLES
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 4
    sc.cycles.glossy_bounces = 3
    sc.cycles.diffuse_bounces = 2
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
else:
    eng = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
    sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in eng else 'BLENDER_EEVEE'
    try:
        sc.eevee.taa_render_samples = SAMPLES
    except Exception:
        pass


def mat(name, col, metal=0.0, rough=0.4, emit=0.0, alpha=1.0, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if coat and 'Coat Weight' in b.inputs:
        b.inputs['Coat Weight'].default_value = coat
    if emit:
        if 'Emission Color' in b.inputs:
            b.inputs['Emission Color'].default_value = (*col, 1)
        if 'Emission Strength' in b.inputs:
            b.inputs['Emission Strength'].default_value = emit
    return m


GOLD = mat('gold', (1.0, 0.78, 0.30), 1.0, 0.22)
FLOOR = mat('floor', (0.02, 0.025, 0.05), 0.6, 0.12)
BILL = mat('bill', (0.15, 0.7, 0.35), 0.0, 0.5)
_bp = os.path.join(HERE, '..', 'public', 'photos', 'bill.jpg')
if os.path.exists(_bp):
    _n = BILL.node_tree.nodes
    _t = _n.new('ShaderNodeTexImage')
    _t.image = bpy.data.images.load(os.path.abspath(_bp))
    BILL.node_tree.links.new(_t.outputs['Color'], _n['Principled BSDF'].inputs['Base Color'])
    _n['Principled BSDF'].inputs['Roughness'].default_value = 0.6
BREAD = mat('bread', (0.62, 0.38, 0.14), 0.0, 0.75)
WALL = mat('wall', (0.85, 0.8, 0.7), 0.0, 0.8)
SMKT = mat('smkt', (0.05, 0.16, 0.42), 0.0, 0.55)
SIGN = mat('sign', (1.0, 0.85, 0.35), 0.0, 0.4, emit=1.1)
ROOF = mat('roof', (0.55, 0.12, 0.1), 0.0, 0.7)
GROUND = mat('ground', (0.08, 0.2, 0.09), 0.0, 0.9)
GLOW = [mat('glow%d' % i, c, 0.0, 0.3, emit=2.2) for i, c in enumerate(ACC)]
BODY = [mat('body%d' % i, c, 0.3, 0.25, coat=0.6) for i, c in enumerate(ACC)]

# ---------- world (dark navy gradient with soft studio lights for reflections)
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
cr.color_ramp.elements[0].color = (0.01, 0.015, 0.04, 1)
cr.color_ramp.elements[1].color = (0.04, 0.06, 0.15, 1)
nt.links.new(tc.outputs['Generated'], sp.inputs['Vector'])
nt.links.new(sp.outputs['Z'], mr.inputs['Value'])
nt.links.new(mr.outputs['Result'], cr.inputs['Fac'])
nt.links.new(cr.outputs['Color'], bg.inputs['Color'])
bg.inputs['Strength'].default_value = 0.55


def add(op, **kw):
    getattr(bpy.ops.mesh, op)(**kw)
    return bpy.context.object


def smooth(o):
    for p in o.data.polygons:
        p.use_smooth = True


def bevel(o, wd=0.04, seg=3):
    m = o.modifiers.new('bv', 'BEVEL')
    m.width = wd
    m.segments = seg


# ---------- long reflective floor
fl = add('primitive_plane_add', size=1, location=(N * SP / 2, 0, 0))
fl.scale = (N * SP + 160, 90, 1)
fl.data.materials.append(FLOOR)

# grid lines on the floor
for gx in range(-40, int(N * SP) + 60, 6):
    g = add('primitive_cube_add', size=1, location=(gx, 0, 0.01))
    g.scale = (0.02, 90, 0.005)
    g.data.materials.append(GLOW[1])
    g.data.materials[0] = mat('gl', (0.15, 0.25, 0.7), 0, 0.5, emit=0.6)
for gy in range(-40, 50, 6):
    g = add('primitive_cube_add', size=1, location=(N * SP / 2, gy, 0.01))
    g.scale = (N * SP + 160, 0.02, 0.005)
    g.data.materials.append(mat('gl2', (0.15, 0.25, 0.7), 0, 0.5, emit=0.5))

# ---------- lights (follow the camera)
bpy.ops.object.light_add(type='AREA', location=(0, -8, 9))
KEY = bpy.context.object
KEY.data.energy = 4500
KEY.data.size = 10
bpy.ops.object.light_add(type='AREA', location=(0, 6, 6))
RIM = bpy.context.object
RIM.data.energy = 3000
RIM.data.size = 8
RIM.data.color = (0.4, 0.6, 1.0)

CARDS = []
for k in range(3):
    bpy.ops.mesh.primitive_plane_add(size=1)
    cd = bpy.context.object
    cd.scale = (10, 4, 1)
    m = bpy.data.materials.new('card%d' % k)
    m.use_nodes = True
    nn = m.node_tree.nodes
    nn.clear()
    em = nn.new('ShaderNodeEmission')
    em.inputs['Strength'].default_value = 3.0
    em.inputs['Color'].default_value = (1.0, 0.93, 0.8, 1) if k < 2 else (0.5, 0.7, 1.0, 1)
    ou = nn.new('ShaderNodeOutputMaterial')
    m.node_tree.links.new(em.outputs[0], ou.inputs[0])
    cd.data.materials.append(m)
    cd.visible_camera = False
    CARDS.append(cd)

# ---------- station sets
animated = []  # (obj, kind, params)
rnd = random.Random(7)


def coin(loc, r=1.0, mt=GOLD):
    c = add('primitive_cylinder_add', radius=r, depth=r * 0.17, vertices=64, location=loc)
    c.data.materials.append(mt)
    bevel(c, 0.03 * r, 3)
    smooth(c)
    return c


def build_station(i):
    x = i * SP
    a = i % len(ACC)
    kind = 5 if SCENES[i]['id'].startswith('town') else i % 5
    # pedestal ring
    ring = add('primitive_torus_add', major_radius=7.5, minor_radius=0.08, location=(x, 2, 0.1), major_segments=96, minor_segments=12)
    ring.data.materials.append(GLOW[a])
    animated.append((ring, 'pulse', (i,)))
    if kind == 0:  # coin stacks of growing height
        for k in range(7):
            n = 3 + (k * (i + 3)) % 9
            for j in range(n):
                coin((x - 6 + k * 2.0, 3.5, 0.2 + j * 0.2), 0.85)
            animated.append((None, 'noop', ()))
        big = coin((x + 5.5, -1, 3.2), 2.2)
        big.rotation_euler = (math.radians(90), 0, 0)
        animated.append((big, 'spin', (i,)))
    elif kind == 1:  # rising bars
        for k in range(6):
            b = add('primitive_cube_add', size=1, location=(x - 5 + k * 2.0, 3, 0))
            b.data.materials.append(BODY[(a + k) % len(BODY)])
            bevel(b, 0.08, 3)
            animated.append((b, 'bar', (i, k, 1.5 + 4.5 * (0.25 + 0.75 * abs(math.sin(i * 1.7 + k * 1.1))))))
    elif kind == 2:  # ring of floating coins around glowing orb
        orb = add('primitive_uv_sphere_add', radius=1.6, location=(x, 3, 3.4), segments=48, ring_count=24)
        orb.data.materials.append(GLOW[a])
        smooth(orb)
        animated.append((orb, 'bob', (i, 3.4)))
        for k in range(9):
            c = coin((x, 3, 3.4), 0.7)
            c.rotation_euler = (math.radians(90), 0, 0)
            animated.append((c, 'orbit', (i, k, 9)))
    elif kind == 3:  # falling dollar bills
        for k in range(26):
            bl = add('primitive_cube_add', size=1, location=(x + rnd.uniform(-9, 9), rnd.uniform(-1, 8), rnd.uniform(0, 12)))
            bl.scale = (1.5, 0.65, 0.02)
            bl.data.materials.append(BILL)
            animated.append((bl, 'fall', (rnd.random() * 20, rnd.uniform(-1, 1), x)))
        big = coin((x + 6, 0, 3.2), 2.0)
        big.rotation_euler = (math.radians(90), 0, 0)
        animated.append((big, 'spin', (i,)))
    elif kind == 5:  # miniature town with a supermarket and bread
        g = add('primitive_cube_add', size=1, location=(x, 3, -0.15))
        g.scale = (18, 11, 0.3)
        g.data.materials.append(GROUND)
        bevel(g, 0.08, 2)
        for hx in range(-3, 4):
            for hy in range(2):
                if hx == 0 and hy == 0:
                    continue
                hh = 1.0 + 0.4 * ((hx * 3 + hy) % 3)
                w_ = add('primitive_cube_add', size=1, location=(x + hx * 2.3, 0.8 + hy * 4.4, hh / 2))
                w_.scale = (1.5, 1.5, hh)
                w_.data.materials.append(WALL)
                bevel(w_, 0.04, 2)
                r_ = add('primitive_cone_add', radius1=1.25, radius2=0, depth=0.9, vertices=4, location=(x + hx * 2.3, 0.8 + hy * 4.4, hh + 0.45))
                r_.rotation_euler = (0, 0, math.radians(45))
                r_.data.materials.append(ROOF)
        sm = add('primitive_cube_add', size=1, location=(x, 0.8, 0.9))
        sm.scale = (4.2, 2.6, 1.8)
        sm.data.materials.append(SMKT)
        bevel(sm, 0.05, 2)
        sg = add('primitive_cube_add', size=1, location=(x, -0.6, 1.6))
        sg.scale = (3.6, 0.1, 0.5)
        sg.data.materials.append(SIGN)
        for k in range(20):
            lf = add('primitive_uv_sphere_add', radius=0.22, location=(x - 4.5 + (k % 10) * 1.0, 6.5 + (k // 10) * 1.0, 0.25), segments=24, ring_count=12)
            lf.scale = (1.5, 0.8, 0.8)
            lf.data.materials.append(BREAD)
            smooth(lf)
            animated.append((lf, 'bobsmall', (k * 0.5,)))
    else:  # glass-ish columns + percentage discs
        for k in range(4):
            d = add('primitive_cylinder_add', radius=1.5, depth=1, vertices=64, location=(x - 6 + k * 4, 3.5, 0))
            d.data.materials.append(BODY[(a + k) % len(BODY)])
            bevel(d, 0.06, 3)
            smooth(d)
            animated.append((d, 'bar', (i, k, 1.2 + 3.5 * (0.3 + 0.7 * abs(math.cos(i + k))))))
    # sparkles
    for k in range(14):
        s = add('primitive_ico_sphere_add', radius=0.07, subdivisions=1, location=(x + rnd.uniform(-10, 10), rnd.uniform(-2, 9), rnd.uniform(0.5, 9)))
        s.data.materials.append(GLOW[a])
        animated.append((s, 'twinkle', (rnd.random() * 6,)))


for i in range(N):
    build_station(i)

bpy.ops.object.camera_add()
cam = bpy.context.object
cam.data.lens = 32
cam.data.dof.use_dof = True
cam.data.dof.aperture_fstop = 4.0
sc.camera = cam

# compositor glow (skipped on Blender versions without scene.node_tree)
try:
    sc.use_nodes = True
    cn = sc.node_tree
    for n in list(cn.nodes):
        cn.nodes.remove(n)
    rl = cn.nodes.new('CompositorNodeRLayers')
    gl = cn.nodes.new('CompositorNodeGlare')
    gl.glare_type = 'BLOOM' if hasattr(gl, 'glare_type') and 'BLOOM' in [e.identifier for e in gl.bl_rna.properties['glare_type'].enum_items] else 'FOG_GLOW'
    try:
        gl.threshold = 0.9
        gl.quality = 'MEDIUM'
    except Exception:
        pass
    co = cn.nodes.new('CompositorNodeComposite')
    cn.links.new(rl.outputs['Image'], gl.inputs['Image'])
    cn.links.new(gl.outputs['Image'], co.inputs['Image'])


except Exception as ex:
    print('NO_COMPOSITOR', ex)

# ---------- camera path
starts = [s['start'] for s in SCENES]
ends = [s['start'] + s['frames'] for s in SCENES]
TRANS = 70  # 60fps frames of flight between stations


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def cam_pose(f):
    # which station
    i = 0
    for k in range(N):
        if f >= starts[k]:
            i = k
    local = (f - starts[i]) / max(1, ends[i] - starts[i])
    x0 = i * SP
    # shot style per station
    st = i % 4
    drift = (local - 0.5)
    if st == 0:
        p = (x0 - 3 + drift * 6, -15 + drift * 3, 4.2)
        tg = (x0, 2.5, 2.4)
    elif st == 1:
        p = (x0 + 6 - drift * 8, -11, 2.2 + drift * 1.5)
        tg = (x0 - 1, 3, 2.4)
    elif st == 2:
        ang = math.radians(-100 + drift * 36)
        p = (x0 + 16 * math.cos(ang) * 0.6, 3 + 16 * math.sin(ang), 5.0)
        tg = (x0, 3, 2.6)
    else:
        p = (x0 + drift * 5, -17 + drift * 4, 7.0 - drift * 2)
        tg = (x0, 3, 2.0)
    # flight into next station during the tail of this scene
    if i < N - 1 and f > ends[i] - TRANS:
        t = ease((f - (ends[i] - TRANS)) / TRANS)
        nx = (i + 1) * SP
        np_ = (nx - 3 - 3, -15, 4.2)
        ntg = (nx, 2.5, 2.4)
        p = tuple(p[k] + (np_[k] - p[k]) * t for k in range(3))
        tg = tuple(tg[k] + (ntg[k] - tg[k]) * t for k in range(3))
        p = (p[0], p[1], p[2] + math.sin(t * math.pi) * 2.5)  # arc up for a swooping feel
    return p, tg


def idx_at(f):
    i = 0
    for k in range(N):
        if f >= starts[k]:
            i = k
    return i


def look_at(obj, tg):
    from mathutils import Vector
    d = Vector(tg) - obj.location
    obj.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()


def apply(f):
    t = f / 60.0
    p, tg = cam_pose(f)
    cam.location = p
    look_at(cam, tg)
    # dof focus
    from mathutils import Vector
    cam.data.dof.focus_distance = (Vector(tg) - Vector(p)).length
    cam.data.dof.aperture_fstop = 1.6 if SCENES[idx_at(f)]['id'].startswith('town') else 4.0
    KEY.location = (p[0] + 4, p[1] - 2, 9)
    RIM.location = (p[0] - 4, 8, 6)
    CARDS[0].location = (p[0] - 12, p[1] + 6, 10); CARDS[0].rotation_euler = (math.radians(50), 0, math.radians(-30))
    CARDS[1].location = (p[0] + 12, p[1] + 4, 9); CARDS[1].rotation_euler = (math.radians(55), 0, math.radians(30))
    CARDS[2].location = (p[0], p[1] + 22, 8); CARDS[2].rotation_euler = (math.radians(100), 0, 0)
    for o, kind, pr in animated:
        if o is None:
            continue
        if kind == 'spin':
            o.rotation_euler = (math.radians(90), 0, t * 1.4 + pr[0])
        elif kind == 'pulse':
            s = 1 + 0.03 * math.sin(t * 2 + pr[0])
            o.scale = (s, s, s)
        elif kind == 'bar':
            i, k, hgt = pr
            st = starts[i] / 60.0
            g = ease((t - st - 0.15 * k) / 1.4)
            h = max(0.02, hgt * g)
            o.scale = (1.5, 1.5, h) if o.data.name.startswith('Cube') else (1, 1, h)
            o.location.z = h / 2
        elif kind == 'bobsmall':
            o.location.z = 0.25 + 0.06 * abs(math.sin(t * 2 + pr[0]))
        elif kind == 'bob':
            o.location.z = pr[1] + 0.3 * math.sin(t * 1.6 + pr[0])
        elif kind == 'orbit':
            i, k, n = pr
            ang = t * 0.9 + k * 2 * math.pi / n
            o.location = (i * SP + 5 * math.cos(ang), 3 + 5 * math.sin(ang) * 0.9, 3.4 + 0.5 * math.sin(ang * 2))
            o.rotation_euler = (math.radians(90), 0, ang + math.pi / 2)
        elif kind == 'fall':
            ph, sd, x = pr
            z = 12 - ((t * 1.6 + ph) % 12)
            o.location.z = z
            o.rotation_euler = (t * 0.7 + ph, t * 0.5, ph + sd * t)
        elif kind == 'twinkle':
            s = 0.5 + 0.5 * math.sin(t * 3 + pr[0])
            o.scale = (s, s, s)


_shots = open(os.path.join(HERE, '..', 'src', 'shots.ts'), encoding='utf-8').read()
MODE = {m.group(1): m.group(2) for m in re.finditer(r"(\w+):\s*\{mode: '(\w+)'", _shots)}


def needed(f):
    for k in range(N):
        if starts[k] - 45 <= f <= ends[k] + 45 and MODE.get(SCENES[k]['id'], '3d') != 'photo':
            return True
    return False


os.makedirs(OUT, exist_ok=True)
for f in range(F0, F1 + 1, STEP):
    if not needed(f):
        continue
    path = os.path.join(OUT, 'w_%06d.png' % f)
    if os.path.exists(path):
        continue
    apply(f)
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
print('DONE', F0, F1)
