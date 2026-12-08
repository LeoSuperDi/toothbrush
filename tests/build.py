#!/usr/bin/env python3
"""Builds the test copies of ../index.html into tests/out/.

  test3d.html  real three.js (from node_modules) plus window.__t / window.__a so tests can reach inside the app
               and window.__force to pick the world the next spin lands on
  test2d.html  three.js blocked, so the app uses its 2D fallback
  testgl.html  like test3d but WebGL keeps its picture, so tests can read pixels back

Set APP_HTML to test a different copy of the page, THREE_JS to use a different three.js file."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = HERE + '/out'
THREE = os.environ.get('THREE_JS') or HERE + '/node_modules/three/build/three.min.js'
if not os.path.exists(THREE): sys.exit('three.js not found at %s. Run "npm install" in tests/ first.' % THREE)
s = open(os.environ.get('APP_HTML') or ROOT + '/index.html').read()

def swap(text, a, b):
    assert text.count(a) == 1, 'expected exactly one of: ' + a[:70]
    return text.replace(a, b)

CDN = 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js'
HOOK = ("window.__t={shipSprite,lmSprite,WORLDS,map2Prepare,lmFill,map2Build,map2SetStop,map2Frame,start,M2,"
        "get prep(){return groundPrep},setWorld(w){curWorld=w},stop(){running=false;cancelAnimationFrame(raf);},"
        "streaks,slot,dayKey,NEED,PATROLS,get db(){return db},get elapsed(){return elapsed}};\n"
        "window.__a={setWorld(w){curWorld=w},setAc(c){ac=c;hum=null},setSector(n){sector=n},"
        "fns:{ignite,swoosh,halftimeHorn,jump,fanfare,sad,ambient,startHum,stopHum,revealSound}};\n})();\n</script>")
s = swap(s, '})();\n</script>', HOOK)
s = swap(s, 'function pickWorld(){', 'function pickWorld(){ if(window.__force) return worldById(window.__force);')
os.makedirs(OUT, exist_ok=True)
three_url = 'file://' + THREE
open(OUT + '/test3d.html', 'w').write(swap(s, CDN, three_url))
open(OUT + '/test2d.html', 'w').write(swap(s, CDN, 'file:///nonexistent/three.min.js'))
gl = swap(s, 'new T3.WebGLRenderer({canvas,antialias:true,alpha:true});', 'new T3.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});')
open(OUT + '/testgl.html', 'w').write(swap(gl, CDN, three_url))
print('built test3d.html, test2d.html, testgl.html in', OUT)
