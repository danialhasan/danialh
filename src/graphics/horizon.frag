#version 300 es
precision highp float;

uniform vec2 resolution;
uniform float ribs;
uniform float time;
uniform float scroll;
uniform vec3 pointer; // UV, strength
uniform vec3 palette[7]; // iceA, iceB, iceC, violet, warm, warmWhite, violetGlow
out vec4 pixel;

float bell(float x) { return exp2(-x * x); }

float hash(vec2 p) {
	vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
	q += dot(q, q.yzx + 33.33);
	return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f*f*f*(f*(f*6. - 15.) + 10.);
	return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
		mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y) - .5;
}

float fbm(vec2 p) {
	const mat2 turn = mat2(1.74, 1.19, -1.19, 1.74);
	float f = noise(p);
	p = turn*p + 8.3;
	f += .42*noise(p);
	return f + .16*noise(turn*p);
}

// A reflected studio strip with a cold interference fringe on the left.
// The three ray heights split at grazing angles through the glass.
vec3 strip(vec3 d, float width) {
	vec3 a = d / width;
	return exp2(-a*a);
}

vec3 metal(vec2 p, float dispersion, float light, float t) {
	float x = p.x, y = p.y;
	vec2 q = vec2(3.8*x, 1.3*y);
	float fold = fbm(q + vec2(.26*t, cos(.57*t)));
	float flow = fbm(q + vec2(fold, .53*fold) - vec2(.16*t, .24*t));
	float tide = .044*sin(12.*x - t + 1.2) + .019*cos(17.*x + 1.6*t);
	float crest = .03 + .385*smoothstep(.01, .46, x) + .06*smoothstep(.64, 1., x);
	crest += tide + .105*flow + .052*fold;
	float d = y - crest;
	d -= .03*sin(32.*x+flow*3.+t)*bell(6.*(x-.28));
	d += .46*bell(7.8*(x+.025))*(1.-smoothstep(.0,.2,y));
	// Fold the upper reflection back over itself as the surface turns.
	float w = d + .135*sin(6.8*d + 12.*x + 3.5*fold + t)*smoothstep(0., .49, d);
	w += .26*flow + .085*light;
	w += .085*sin(12.*w + 13.*x + t + 2.*fold)*smoothstep(.09,.52,d);
	float rim = d / (.9 + .27*sin(8.*x + t) + .33*flow);
	vec3 ray = rim + vec3(dispersion, 0., -dispersion);

	float violet = bell((x-.29-.035*sin(t))*8.);
	float gold = smoothstep(.66, .94, x + .09*fold + .02*sin(t));
	vec3 ice = mix(palette[0], palette[1], smoothstep(.24,.50,x));
	ice = mix(ice, palette[2], smoothstep(.51,.70,x));
	vec3 tint = mix(ice, palette[3], violet);
	tint = mix(tint, palette[4], gold);
	vec3 white = mix(vec3(.92,.96,1.), palette[5], gold);

	// Broad, defocused softboxes in the convex part of the metal.
	float sky = .20 + .59*bell((w-.23)*6.) + .45*bell((w-.60)*9.);
	vec3 upper = tint*sky;
	upper += white*(.54*bell((w-.21+.09*flow)*11.) + .32*bell((w-.48)*18.));
	upper += tint*.28*bell((w-.045)*32.);
	upper *= 1. - .71*bell((w-.1-.085*fold)*33.);
	upper += .25*white*bell((w-.072-.085*fold)*63.);
	upper *= .8+.22*sin(11.*x + 3.*w - t);
	upper += violet*palette[6]*bell((w-.34)*8.);
	float cutoff = x - .17 - .105*y + .092*fold + .07*sin(y*4.6+t);
	upper *= smoothstep(-.022,.048,cutoff);
	upper += white*.76*bell(cutoff*168.) + tint*.53*bell(cutoff*57.);

	// Dark return under the lip, with a second inverted reflection.
	vec3 col = vec3(.009,.012,.021);
	col += upper*smoothstep(.002,.031,rim);
	col += tint*.45*strip(ray-.019, .026);
	col += white*.26*strip(ray-.040, .009);
	col += tint*.23*strip(ray+.026, .013);
	float returnWidth = .028 + .085*bell((x-.32)*5.) + .04*flow;
	vec3 echo = ray + returnWidth*(1. + .28*sin(17.*x + t + 2.*fold));
	col += (.23 + .41*bell((x-.42)*5.))*mix(tint,white,.78)*strip(echo, .011);
	col += tint*.26*strip(echo+.023, .026);
	col += .24*white*strip(echo-.008, .004);
	col += .48*white*strip(echo + .058 + .034*sin(x*22.+t), .014)*bell((x-.39)*6.);
	vec3 normal = normalize(vec3(.48*flow, 1., 8.*rim));
	float fresnel = pow(1. - abs(normal.z), 5.);
	col += white*(.66*strip(ray, .012) + .47*fresnel) + tint*.22*strip(ray, .043);
	return col * smoothstep(.01,.145,x + .022*sin(14.*y+t));
}

void main() {
	vec2 uv = gl_FragCoord.xy / resolution;
	float t = .26*time + 1.55*scroll;
	vec2 delta = uv - pointer.xy;
	delta.x *= resolution.x / resolution.y;
	float dist = length(delta);
	float touch = pointer.z*bell(dist*2.45);
	float tilt = (pointer.x-.5)*pointer.z;
	float ripple = touch*(.045*cos(16.*dist-2.6*time) + .11*delta.y);

	// Each reed has a cylindrical cross section, with steeper rays near the bevel.
	float phase = uv.x*ribs;
	float u = fract(phase)*2.-1.;
	float z = sqrt(1.085-u*u);
	float lens = u/z;
	float curve = 1.-z;
	vec2 p = uv;
	p.x += (-.35*u+.115*lens + .42*tilt + .21*touch)/ribs;
	p.y += curve*(.013+.061*cos(16.*p.x+t+uv.y*6.)) - .001*lens;
	p.y += .014*sin(3.*u+2.*uv.y+14.*p.x+t)*(.3+bell((uv.x-.26)*5.));
	p.y += ripple + .065*scroll + .13*tilt*(uv.x-.5);
	vec3 col = metal(p, .0025*lens+.0014, tilt + touch, t);
	col *= .93 + .10*z - .21*curve + .049*u;
	col += vec3(.8,.88,1.) * (.036*bell((u+.88)*7.) + .025*bell((u-.76)*4.) + .075*touch);

	float seam = (1.-abs(u))*.5*resolution.x/ribs;
	col *= 1. - .29*bell(seam*.42);
	col += vec3(.89,.93,1.)*(.18+.115*cos(uv.y*8.+p.x*13.+t))*bell((seam-.85)*1.2)*step(u,0.);
	col += .06*bell(seam*1.45);
	col = mix(vec3(.02745,.03137,.04314), col, smoothstep(.0,.18,uv.y));
	col += (hash(gl_FragCoord.xy)-.5)*.018;
	pixel = vec4(col,1.);
}
