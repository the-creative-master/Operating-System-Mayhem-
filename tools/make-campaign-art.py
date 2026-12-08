"""Generate the eight original campaign landmarks; embed with embed-svg.cjs."""
from pathlib import Path
# Distinct silhouettes, not recolored copies of one building.
forms=[
('annex','<path d="M54 276V94l146-67 146 67v182Z M40 96h320 M72 116h256 M74 260h252"/><path d="M168 276V156h64v120M88 142h48v66H88zM264 142h48v66h-48z"/><path d="M92 156h40m-40 13h40m-40 13h40m136-26h40m-40 13h40m-40 13h40"/>'),
('foundry','<path d="M42 278V143l68-41v41l68-41v41l65-41v176ZM259 278V57h36v221M312 278V24h34v254"/><path d="M264 48h26m26-33h26M60 184h165v24H60zM70 237h38v41m28 0v-41h38v41M275 33q-22-28 5-31m44 2q-21-20 2-30"/>'),
('shelter','<path d="M40 153 200 36l160 117-18 22-142-99L58 175Z M75 169v109h250V169M166 278v-94h68v94"/><path d="M97 179h44v46H97zM259 179h44v46h-44zM164 124h72m-36-29v59M44 279h314"/>'),
('conservatory','<path d="M35 277V151Q35 28 200 28t165 123v126Z M35 151h330M200 28v249M98 277V150Q98 53 200 28M302 277V150Q302 53 200 28M35 208h330M164 277v-68h72v68"/><path d="M73 108h254M115 62h170M65 277v-30m270 30v-30"/>'),
('transmitter','<path d="m111 278 89-246 89 246M132 218h136M156 152h88M176 95h48M144 214l100-62M158 152l66-57M70 278h260M200 29V6"/><path d="M148 39q-50 41 0 82m104-82q50 41 0 82M125 17q-76 63 0 126m150-126q76 63 0 126"/><path d="M37 278v-83h75m176 0h75v83M51 214h40m-40 16h40m218-16h40m-40 16h40"/>'),
('pumphouse','<path d="M64 278V130h272v148M48 130l152-70 152 70M91 278v-86h67v86m84 0v-86h67v86M176 130V41h48v89M184 41V20h32v21"/><path d="M29 269q20-16 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0M29 289q20-16 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0"/>'),
('boundary','<path d="M34 278V69h65v209M301 278V69h65v209M22 69l44-49 45 49m178 0 45-49 44 49M99 115h202M99 139h202M99 253h202M165 139v114m70-114v114M64 96v35m270-35v35"/><path d="M118 139v114m166-114v114M99 188h202M146 263h108M46 164h40m228 0h40"/>'),
('concert','<path d="M30 278V83L200 9 370 83v195ZM48 95h304M67 117h266M79 278V129h242v149M149 278v-94h102v94M167 184v-33h66v33M87 130q3 83 54 104m172-104q-3 83-54 104M101 130v104m198-104v104M44 278h312"/><path d="M173 214h65v17h-65zm5 17v39m54-39v39M194 49v31m-13-15h26"/>')]
for i,(name,paths) in enumerate(forms):
 svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="400" height="310" viewBox="0 0 400 310"><defs><linearGradient id="metal" x2="0.7" y2="1"><stop stop-color="#6c8192"/><stop offset=".5" stop-color="#263b4c"/><stop offset="1" stop-color="#101e2d"/></linearGradient><linearGradient id="trim"><stop stop-color="#f7db9b"/><stop offset="1" stop-color="#a37c50"/></linearGradient></defs><ellipse cx="200" cy="286" rx="185" ry="17" fill="#020714" opacity=".55"/><g fill="url(#metal)" stroke="url(#trim)" stroke-width="3" stroke-linejoin="round">{paths}</g><g fill="#bce9ed">'''
 for x in range(82,340,47):
  svg+=f'<circle cx="{x}" cy="272" r="2"/><path d="M{x-3} 103h6v5h-6z" opacity=".65"/>'
 svg+='</g><path d="M32 297h336" stroke="#8ca4ac" stroke-width="2"/></svg>\n'
 Path('assets/rpg/campaign-'+name+'.svg').write_text(svg)
print('8 campaign SVG landmarks generated.')
