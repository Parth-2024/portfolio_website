// The 3D pieces. A page asks for one with <div class="stage" data-scene="mask"></div>.
{
  const T = window.THREE;
  const RED = 0xe0202b, BLUE = 0x2340c4, INK = 0x0d0b24, WHITE = 0xffffff;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Outline of the 2099 spider symbol: each part is an outer edge (o) and its holes (h).
  const SYMBOL = [{"o":[[-0.091,-0.14],[-0.085,-0.183],[-0.003,-0.259],[0.09,-0.176],[0.09,-0.14],[0.069,-0.108],[0.003,-0.171],[-0.005,-0.171],[-0.067,-0.108]],"h":[]},{"o":[[-0.108,-0.073],[-0.149,-0.133],[-0.142,-0.297],[-0.077,-0.355],[-0.112,-0.283],[-0.112,-0.144],[-0.082,-0.097]],"h":[]},{"o":[[0.108,-0.072],[0.081,-0.095],[0.112,-0.144],[0.109,-0.297],[0.079,-0.355],[0.144,-0.295],[0.15,-0.138]],"h":[]},{"o":[[0.162,-0.019],[0.132,-0.044],[0.182,-0.124],[0.144,-0.979],[0.178,-0.946],[0.229,-0.138],[0.226,-0.117]],"h":[]},{"o":[[-0.164,-0.018],[-0.228,-0.123],[-0.181,-0.928],[-0.177,-0.95],[-0.141,-0.982],[-0.181,-0.121],[-0.131,-0.044]],"h":[]},{"o":[[-0.003,0.745],[-0.34,0.383],[-0.079,0.127],[-0.079,0.114],[-0.149,0.001],[0.003,-0.145],[0.149,0.001],[0.079,0.114],[0.079,0.127],[0.34,0.388]],"h":[[[-0.003,0.142],[0.01,0.135],[0.065,0.047],[0.064,0.035],[0.003,-0.021],[-0.012,-0.018],[-0.068,0.035]],[[-0.145,0.497],[-0.136,0.492],[-0.142,0.4],[-0.056,0.249],[-0.059,0.192],[-0.238,0.387],[-0.236,0.401]],[[0.142,0.499],[0.24,0.391],[0.081,0.209],[0.055,0.192],[0.054,0.245],[0.14,0.396]]]},{"o":[[-0.074,0.837],[-0.219,0.79],[-0.537,0.421],[-0.132,0.078],[-0.109,0.106],[-0.112,0.115],[-0.431,0.405],[-0.433,0.418]],"h":[]},{"o":[[0.074,0.838],[0.433,0.417],[0.41,0.386],[0.109,0.115],[0.113,0.1],[0.133,0.078],[0.537,0.421],[0.217,0.79]],"h":[]},{"o":[[0.145,0.981],[0.638,0.421],[0.627,0.403],[0.171,0.058],[0.262,-0.082],[0.221,-0.874],[0.226,-0.899],[0.29,-0.832],[0.376,0.017],[0.279,-0.024],[0.251,0.015],[0.251,0.028],[0.795,0.395],[0.35,0.918]],"h":[]},{"o":[[-0.144,0.981],[-0.346,0.921],[-0.795,0.399],[-0.788,0.387],[-0.251,0.028],[-0.254,0.012],[-0.278,-0.024],[-0.376,0.015],[-0.288,-0.836],[-0.226,-0.899],[-0.219,-0.883],[-0.255,-0.294],[-0.26,-0.082],[-0.172,0.062],[-0.613,0.392],[-0.64,0.423]],"h":[]}];

  // ---------- Materials: flat comic shading in three steps ----------
  const steps = new T.DataTexture(new Uint8Array([90, 175, 255, 255]), 4, 1, T.RedFormat);
  steps.minFilter = steps.magFilter = T.NearestFilter;
  steps.needsUpdate = true;
  const toon = (color, more) => new T.MeshToonMaterial({ color, gradientMap: steps, ...more });
  const flat = (color, more) => new T.MeshBasicMaterial({ color, ...more });
  const ink = flat(INK, { side: T.BackSide });

  const canvas = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };

  // A mesh with a black comic outline
  const inked = (geometry, material, line = 0.03) => {
    const g = new T.Group();
    const back = geometry.clone();
    const p = back.attributes.position, n = back.attributes.normal;
    for (let i = 0; i < p.count; i++)
      p.setXYZ(i, p.getX(i) + n.getX(i) * line, p.getY(i) + n.getY(i) * line, p.getZ(i) + n.getZ(i) * line);
    g.add(new T.Mesh(geometry, material), new T.Mesh(back, ink));
    return g;
  };

  // A rounded limb between two points
  const limb = (a, b, r, color, line = 0.03) => {
    const from = new T.Vector3(...a), to = new T.Vector3(...b), d = to.clone().sub(from);
    const m = inked(new T.CapsuleGeometry(r, d.length(), 6, 16), toon(color), line);
    m.position.copy(from).add(to).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    return m;
  };

  // ---------- The mask ----------
  // Every point is mapped by its angle from the nose, so the web drawn on a flat canvas wraps the head.
  const faceMap = geometry => {
    const p = geometry.attributes.position, uv = geometry.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), l = Math.hypot(x, y, z);
      const angle = Math.acos(Math.min(1, Math.max(-1, z / l))) / Math.PI, r = Math.hypot(x, y) || 1;
      uv.setXY(i, 0.5 + (x / r) * angle / 2, 0.5 + (y / r) * angle / 2);
    }
    return geometry;
  };

  // The suit's web spreads from the collar, seen from the front, so it runs on from one part to the next
  const suitMap = (geometry, [sx, sy], [px, py]) => {
    const p = geometry.attributes.position, uv = geometry.attributes.uv;
    for (let i = 0; i < p.count; i++)
      uv.setXY(i, 0.5 + (p.getX(i) * sx + px) / 7, 0.5 + (p.getY(i) * sy + py + 1.35) / 7);
    return geometry;
  };

  const headShape = grow => {
    const g = faceMap(new T.SphereGeometry(1, 96, 72));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const jaw = Math.max(0, -y) ** 1.4;
      p.setXYZ(i, x * (0.94 - 0.3 * jaw) * grow, y * 1.24 * grow, z * (z > 0 ? 0.98 - 0.1 * jaw : 1.02 - 0.25 * jaw) * grow);
    }
    g.computeVertexNormals();
    return g;
  };

  const webbing = (spokes, rings, width) => canvas(1024, 1024, (c, w) => {
    c.fillStyle = '#e0202b';
    c.fillRect(0, 0, w, w);
    c.translate(w / 2, w / 2);
    c.strokeStyle = '#0d0b24';
    c.lineWidth = width;
    const at = (i, r) => { const a = (i + 0.5) / spokes * Math.PI * 2; return [Math.cos(a) * r, Math.sin(a) * r]; };
    for (let i = 0; i < spokes; i++) {
      c.beginPath(); c.moveTo(0, 0); c.lineTo(...at(i, w)); c.stroke();
      for (let k = 1; k <= rings; k++) {
        const r = w * 0.5 * (k / rings) ** 1.25;
        c.beginPath(); c.moveTo(...at(i, r));
        c.quadraticCurveTo(...at(i + 0.5, r * 0.86), ...at(i + 1, r));
        c.stroke();
      }
    }
  });

  // One eye drawn on the same flat map as the web; the other is its mirror image
  const eyes = (size, squint) => canvas(1024, 1024, (c, w) => {
    c.clearRect(0, 0, w, w);
    c.fillStyle = '#fff';
    for (const side of [-1, 1]) {
      c.save();
      c.translate(w / 2 + side * 82, w / 2 - 22);
      c.scale(side * size, size * squint);
      c.rotate(-0.06);
      c.beginPath();
      c.moveTo(-50, 34);
      c.bezierCurveTo(-46, 2, 20, -58, 66, -52);
      c.bezierCurveTo(76, -10, 58, 44, 14, 52);
      c.bezierCurveTo(-14, 56, -36, 50, -50, 34);
      c.fill();
      c.restore();
    }
  });

  const makeHead = () => {
    const head = new T.Group();
    head.add(new T.Mesh(headShape(1), toon(WHITE, { map: webbing(22, 13, 5) })));
    head.add(new T.Mesh(headShape(1.028), ink));
    const layer = (grow, map, color) => {
      const m = new T.Mesh(headShape(grow), (color === WHITE ? toon : flat)(color, { alphaMap: map, alphaTest: 0.5 }));
      head.add(m);
      return m;
    };
    const rim = eyes(1.24, 1), lens = eyes(1, 1), rimShut = eyes(1.24, 0.6), lensShut = eyes(1, 0.45);
    const rims = [1.006, 1.012, 1.018, 1.024, 1.03].map(g => layer(g, rim, INK));
    const lenses = layer(1.034, lens, WHITE);
    head.squint = on => {
      rims.forEach(m => { m.material.alphaMap = on ? rimShut : rim; });
      lenses.material.alphaMap = on ? lensShut : lens;
    };
    return head;
  };

  // ---------- The spider symbol ----------
  const makeSymbol = (color, depth = 0.16, edge = color) => {
    const g = new T.Group();
    const path = (points, Kind) => new Kind(points.map(([x, y]) => new T.Vector2(x, y)));
    for (const { o, h } of SYMBOL) {
      const s = path(o, T.Shape);
      s.holes = h.map(p => path(p, T.Path));
      const geo = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.02, bevelSegments: 2 });
      geo.translate(0, 0, -depth / 2);
      g.add(new T.Mesh(geo, [toon(color), toon(edge)]));
    }
    return g;
  };

  // ---------- The city ----------
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const makeCity = (count, width, near, far, color, lit) => {
    const windows = canvas(128, 256, (c, w, h) => {
      c.fillStyle = color;
      c.fillRect(0, 0, w, h);
      for (let y = 8; y < h - 8; y += 16) for (let x = 8; x < w - 8; x += 16) {
        if (random() > 0.35) continue;
        c.fillStyle = lit;
        c.fillRect(x, y, 9, 8);
      }
    });
    const geo = new T.BoxGeometry(1, 1, 1);
    geo.translate(0, 0.5, 0);
    const wall = flat(WHITE, { map: windows }), roof = flat(new T.Color(color));
    const mesh = new T.InstancedMesh(geo, [wall, wall, roof, roof, wall, wall], count);
    const o = new T.Object3D();
    for (let i = 0; i < count; i++) {
      const z = near + random() * (far - near);
      o.position.set((i / count - 0.5) * width + random(), 0, z);
      o.scale.set(1 + random() * 1.3, 2 + random() * 5.5, 1 + random());
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    return mesh;
  };

  const makeMoon = (r, x, y, z) => {
    const g = new T.Group();
    const add = (radius, color, dx, dy, dz) => {
      const m = new T.Mesh(new T.CircleGeometry(radius, 64), flat(color));
      m.position.set(dx, dy, dz);
      g.add(m);
    };
    add(r, 0xffe45c, 0, 0, 0);
    for (const [k, dx, dy] of [[0.16, -0.5, 0.35], [0.1, 0.45, 0.6], [0.22, 0.5, -0.2], [0.08, -0.2, -0.6]])
      add(r * k, 0xf6cb3c, dx * r, dy * r, 0.02);
    g.position.set(x, y, z);
    return g;
  };

  // ---------- The whole figure ----------
  const makeHero = pose => {
    const g = new T.Group();
    const head = makeHead();
    head.scale.setScalar(0.62);
    head.position.y = 1.02;
    g.add(head);
    g.head = head;
    const body = inked(new T.CapsuleGeometry(0.36, 0.5, 8, 24), toon(BLUE));
    body.position.y = -0.1;
    body.scale.z = 0.8;
    const chest = inked(faceMap(new T.SphereGeometry(0.44, 32, 24)), toon(WHITE, { map: webbing(16, 10, 9) }));
    chest.scale.set(0.94, 0.86, 0.82);
    chest.position.y = 0.16;
    const belt = inked(new T.CylinderGeometry(0.37, 0.37, 0.12, 24), toon(RED));
    belt.position.y = -0.36;
    belt.scale.z = 0.82;
    const badge = makeSymbol(INK, 0.05);
    badge.scale.setScalar(0.17);
    badge.position.set(0, 0.17, 0.38);
    g.add(body, chest, belt, badge);
    for (const [shoulder, elbow, hand] of pose.arms) {
      g.add(limb(shoulder, elbow, 0.13, RED), limb(elbow, hand, 0.12, RED));
      const fist = inked(new T.SphereGeometry(0.17, 20, 16), toon(RED));
      fist.position.set(...hand);
      g.add(fist);
    }
    for (const [hip, knee, foot] of pose.legs) {
      const mid = knee.map((k, i) => k + (foot[i] - k) * 0.35);
      g.add(limb(hip, knee, 0.17, BLUE), limb(knee, mid, 0.155, BLUE), limb(mid, foot, 0.16, RED));
    }
    return g;
  };

  const strand = (length, r = 0.025) => {
    const m = new T.Mesh(new T.CylinderGeometry(r, r, length, 8), flat(WHITE));
    m.position.y = length / 2;
    return m;
  };

  // ---------- Scenes. Each returns { camera position, frame(t, pointer), press } ----------
  const scenes = {
    mask(scene) {
      const bust = new T.Group(), head = makeHead();
      const neck = inked(new T.CylinderGeometry(0.44, 0.6, 0.9, 32), toon(RED));
      neck.position.y = -1.25;
      const web = toon(WHITE, { map: webbing(30, 17, 5) });
      const chest = inked(suitMap(new T.SphereGeometry(1, 48, 32), [1.55, 1.25], [0, -2.75]), web);
      chest.scale.set(1.55, 1.25, 0.8);
      chest.position.y = -2.75;
      bust.add(neck, chest);
      for (const s of [-1, 1]) {
        const shoulder = inked(suitMap(new T.SphereGeometry(0.62, 32, 24), [1, 1], [s * 1.52, -2.35]), web);
        shoulder.position.set(s * 1.52, -2.35, -0.05);
        bust.add(shoulder, limb([s * 1.72, -2.8, 0], [s * 1.85, -4, 0], 0.4, BLUE));
      }
      const badge = makeSymbol(INK, 0.06);
      badge.scale.setScalar(0.5);
      badge.position.set(0, -2.42, 0.84);
      badge.rotation.x = -0.25;
      bust.add(badge, head);
      const back = makeCity(34, 34, -9, -6, '#2a2f8f', '#ffe45c');
      const front = makeCity(26, 30, -5, -3.5, '#15153f', '#ff5a4d');
      back.position.y = -4.2;
      front.position.y = -6;
      scene.add(makeMoon(2.5, 1.2, 0.9, -10), back, front, bust);
      let squint = false;
      return {
        camera: [0, -0.75, 7.4],
        frame(t, p) {
          head.rotation.y += (p.x * 0.6 - head.rotation.y) * 0.09;
          head.rotation.x += (-p.y * 0.35 - head.rotation.x) * 0.09;
          head.rotation.z = Math.sin(t * 0.8) * 0.03;
          bust.rotation.y = head.rotation.y * 0.18;
          bust.position.y = Math.sin(t * 1.3) * 0.025;
          front.position.x = -p.x * 0.25;
          const shut = p.down || t % 6 > 5.86;
          if (shut !== squint) head.squint(squint = shut);
        }
      };
    },

    web(scene) {
      const spokes = 12, rings = 7, R = 3.6, net = new T.Group(), parts = [];
      const at = (i, r) => new T.Vector3(Math.cos(i / spokes * Math.PI * 2) * r, Math.sin(i / spokes * Math.PI * 2) * r, 0);
      const tube = curve => {
        const geo = new T.TubeGeometry(curve, 14, 0.022, 5);
        parts.push([geo.attributes.position, geo.attributes.position.array.slice()]);
        net.add(new T.Mesh(geo, flat(WHITE)));
      };
      for (let i = 0; i < spokes; i++) {
        tube(new T.LineCurve3(new T.Vector3(), at(i, R * 2.8)));
        for (let k = 1; k <= rings; k++) {
          const r = R * k / rings;
          tube(new T.CatmullRomCurve3([at(i, r), at(i + 0.5, r * 0.88), at(i + 1, r)]));
        }
      }
      const spider = new T.Group();
      const ab = inked(new T.SphereGeometry(0.34, 24, 18), toon(0x2a2558), 0.025);
      ab.scale.set(0.9, 1.2, 0.8); ab.position.set(0, -0.36, 0.3);
      const th = inked(new T.SphereGeometry(0.22, 24, 18), toon(0x2a2558), 0.025);
      th.position.set(0, 0.12, 0.26);
      const mark = makeSymbol(RED, 0.04);
      mark.scale.setScalar(0.2); mark.position.set(0, -0.34, 0.6);
      spider.add(ab, th, mark);
      const legs = [];
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
        const leg = new T.Group(), a = 1.0 - i * 0.62;
        const knee = [s * Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.32], foot = [s * Math.cos(a) * 0.98, Math.sin(a) * 1.08, -0.2];
        leg.add(limb([0, 0, 0], knee, 0.04, 0x2a2558, 0.015), limb(knee, foot, 0.03, 0x2a2558, 0.015));
        leg.position.set(s * 0.1, 0.1, 0.24);
        spider.add(leg);
        legs.push([leg, i * 1.7 + (s > 0 ? 0 : 3)]);
      }
      net.add(spider);
      net.rotation.set(-0.25, 0.3, 0);
      scene.add(net);
      const goal = new T.Vector3(), step = new T.Vector3();
      let hit = -9, centre = [0, 0];
      return {
        camera: [0, 0, 7],
        press(t, p) { hit = t; centre = [p.wx, p.wy]; },
        frame(t, p) {
          const wave = t - hit, size = 0.32 * Math.exp(-wave * 1.4);
          for (const [pos, rest] of parts) {
            for (let i = 0; i < rest.length; i += 3) {
              const d = Math.hypot(rest[i] - centre[0], rest[i + 1] - centre[1]);
              pos.array[i + 2] = rest[i + 2] + Math.sin(d * 3 - wave * 9) * size + Math.sin(t + d) * 0.04;
            }
            pos.needsUpdate = true;
          }
          goal.set(p.wx, p.wy, 0).clampLength(0, 4.5);
          step.copy(goal).sub(spider.position);
          const gap = step.length(), walking = gap > 0.08;
          if (walking) {
            spider.position.addScaledVector(step, Math.min(1, 0.03 / gap));
            const turn = Math.atan2(-step.x, step.y) - spider.rotation.z;
            spider.rotation.z += Math.atan2(Math.sin(turn), Math.cos(turn)) * 0.08;
          }
          for (const [leg, phase] of legs) leg.rotation.z = walking ? Math.sin(t * 16 + phase) * 0.16 : 0;
          net.rotation.y = 0.3 + p.x * 0.12;
        }
      };
    },

    swing(scene) {
      const hero = makeHero({
        arms: [[[0.36, 0.3, 0], [0.5, 0.85, 0.1], [0.3, 1.75, 0.1]], [[-0.36, 0.3, 0], [-0.85, 0.15, 0.1], [-1.2, 0.5, 0.25]]],
        legs: [[[0.18, -0.45, 0], [0.5, -0.8, 0.45], [0.35, -1.4, 0]], [[-0.18, -0.45, 0], [-0.5, -1.05, 0.1], [-0.95, -1.6, -0.2]]]
      });
      const line = strand(9);
      line.position.set(0.3, 6.2, 0.1);
      hero.add(line);
      hero.position.y = -7;
      const pivot = new T.Group();
      pivot.position.y = 6.9;
      pivot.add(hero);
      const back = makeCity(60, 60, -11, -8, '#2a2f8f', '#ffe45c');
      const front = makeCity(44, 50, -6, -4, '#15153f', '#ff5a4d');
      back.position.y = -4.4;
      front.position.y = -6.8;
      scene.add(makeMoon(2, 5, 2, -13), back, front, pivot);
      return {
        camera: [0, 0, 8.5],
        frame(t, p) {
          const a = Math.sin(t * 1.1);
          pivot.rotation.z = a * 0.34;
          hero.rotation.y = Math.cos(t * 1.1) * 0.7 + p.x * 0.3;
          hero.head.rotation.y = p.x * 0.4;
          back.position.x = -a * 0.5;
          front.position.x = -a * 1.1;
        }
      };
    },

    symbol(scene) {
      const symbol = makeSymbol(RED, 0.24, 0x7d0d1d), spin = new T.Group();
      const shadow = makeSymbol(INK, 0.24);
      shadow.position.set(0.09, -0.07, -0.3);
      spin.add(symbol, shadow);
      spin.scale.setScalar(1.8);
      scene.add(spin);
      let turn = 0;
      return {
        camera: [0, 0, 6.4],
        press() { turn += Math.PI * 2; },
        frame(t, p) {
          turn *= 0.95;
          spin.rotation.y = Math.sin(t * 0.7) * 0.45 + p.x * 0.5 + turn;
          spin.rotation.x = -p.y * 0.3;
        }
      };
    },

    hang(scene) {
      const hero = makeHero({
        arms: [[[0.36, 0.3, 0], [0.62, -0.12, 0.4], [0.06, -0.62, 0.55]], [[-0.36, 0.3, 0], [-0.62, -0.12, 0.4], [-0.06, -0.86, 0.55]]],
        legs: [[[0.18, -0.45, 0], [0.95, -0.7, 0.35], [0.13, -1.45, 0.3]], [[-0.18, -0.45, 0], [-0.95, -0.7, 0.35], [-0.13, -1.45, 0.3]]]
      });
      hero.rotation.z = Math.PI;
      hero.position.y = -5.4;
      const line = strand(7, 0.03);
      line.position.set(0, -1.2, 0.55);
      const pivot = new T.Group();
      pivot.position.y = 5.3;
      pivot.add(hero, line);
      scene.add(pivot);
      let squint = false;
      return {
        camera: [0, -0.2, 6.6],
        frame(t, p) {
          pivot.rotation.z = Math.sin(t * 1.2) * 0.07 + p.x * 0.05;
          pivot.rotation.y = Math.sin(t * 0.6) * 0.35 + p.x * 0.4;
          hero.head.rotation.y = -p.x * 0.4;
          hero.head.rotation.x = p.y * 0.25;
          const shut = p.down || t % 5 > 4.86;
          if (shut !== squint) hero.head.squint(squint = shut);
        }
      };
    }
  };

  // ---------- Running a scene ----------
  const start = stage => {
    let renderer;
    try { renderer = new T.WebGLRenderer({ alpha: true, antialias: true }); }
    catch { return; }                                   // no WebGL: the flat symbol in the CSS stays
    stage.classList.add('live');
    stage.append(renderer.domElement);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    const scene = new T.Scene(), camera = new T.PerspectiveCamera(38, 1, 0.1, 60);
    const sun = new T.DirectionalLight(0xffffff, 2.6);
    sun.position.set(-3, 4, 6);
    scene.add(sun, new T.HemisphereLight(0xffffff, 0x8a8adf, 1.5));
    const act = scenes[stage.dataset.scene](scene);
    const [cx, cy, cz] = act.camera;
    const pointer = { x: 0, y: 0, wx: 0, wy: 0, down: false };   // x and y run from -1 to 1; wx and wy are scene units
    let shift = 0;
    let time = 0, last = 0, visible = false, running = false;

    const draw = () => { act.frame(time, pointer); renderer.render(scene, camera); };
    const tick = now => {
      if (!visible || document.hidden) { running = false; return; }
      time += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw();
      requestAnimationFrame(tick);
    };
    const wake = () => {
      if (still || running || !visible) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(tick);
    };

    new ResizeObserver(() => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(cx, cy, cz * Math.max(1, 0.92 / camera.aspect));   // step back in narrow frames
      shift = camera.aspect > 1.3 ? 0.14 : 0;                                // leave room for the title on wide screens
      camera.setViewOffset(w, h, -shift * w, 0, w, h);
      draw();
    }).observe(stage);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(stage);
    document.addEventListener('visibilitychange', wake);
    if (still) return;

    addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect(), clamp = v => Math.max(-1, Math.min(1, v));
      const dx = e.clientX - r.left - r.width * (0.5 + shift), dy = r.top + r.height / 2 - e.clientY;
      const unit = 2 * Math.tan(camera.fov * Math.PI / 360) * camera.position.z / r.height;
      pointer.x = clamp(dx / (r.width / 2));
      pointer.y = clamp(dy / (r.height / 2));
      pointer.wx = dx * unit;
      pointer.wy = dy * unit;
    }, { passive: true });
    stage.addEventListener('pointerdown', () => { pointer.down = true; act.press?.(time, pointer); });
    for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => { pointer.down = false; });
  };

  if (T) document.querySelectorAll('.stage').forEach(start);
}
