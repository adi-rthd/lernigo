// Decorative skyline for the course cover. The view fades into the lesson copy on the left.
export default function Berlin() {
  return <svg className="berlin" aria-hidden="true" viewBox="0 0 360 260" preserveAspectRatio="xMaxYMax meet">
    <circle cx="247" cy="115" r="75" fill="#f4c985" />
    <path fill="#d29569" d="M177 142h140l-6 11H183zm13 21h114l-12 12h-90z" />
    <g fill="none" stroke="#e7edda" strokeWidth="2" strokeLinecap="round">
      <path d="M109 60q7 0 10 6q3-6 10-6m8-16q5 0 7 4q3-4 7-4m-6 31q5 0 7 4q3-4 7-4" />
    </g>
    <path fill="#86af99" d="M0 199h54v-29h20v8h15v-26h6v-9h4v9h7v20h23v-9h24v-30h19v-13h13v40h46v-9h17v-15h5l5-21 5 21h5v25h33v-27h11v-12h7v-19h16v38h25v119H0z" />
    <g fill="#143b36">
      <path d="M211 192l5-116h6l5 116zM216 70l2-60h2l2 60z" />
      <circle cx="219" cy="78" r="17" />
      <path d="M201 76h36v5h-36zM213 53h12v5h-12z" />
      <path fill="#c1d4ae" d="M203 73q15-5 32 0l1 4h-34zm4 12h24q-12 12-24 0z" />
      <path d="M266 190v-35h7v-10h4v-29h4v29h4v10h5v-23a23 23 0 0 1 20-23V96h6v13a23 23 0 0 1 20 23v23h5v-10h4v-29h4v29h4v10h7v105H0v-39h45v-15h29v-20h36v13h32v-10h30v-12h27v13z" />
    </g>
    <path fill="#a3c4a7" d="M289 134h48v5h-48zm4 10h4v14h-4zm9 0h4v14h-4zm9 0h4v14h-4zm9 0h4v14h-4zm9 0h4v14h-4z"/>
    <g fill="#dce4bb">
      <path d="M94 167l57-14 57 14v5H94zm5 8h104v7H99zm-6 48h116v5H93z" />
      {[105,122,139,156,173,190].map(x => <rect key={x} x={x} y="182" width="7" height="41" />)}
    </g>
    <path fill="#092c2b" d="M0 241q75-16 167-8t193-40v67H0z"/>
    <path fill="none" stroke="#749e8b" strokeWidth="2" d="M203 247h94m-39-7h84m-38 12h49" />
  </svg>;
}
