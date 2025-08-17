import type { SVGProps } from "react";
import { cx } from "@/utils/cx";

export const CloudsIllustration = () => {
    return (
        <svg width="152" height="120" viewBox="0 0 152 120" fill="none">
            <circle cx="76" cy="52" r="52" fill="currentColor" className="text-utility-brand-200" />
            {/* Cloud */}
            <g filter="url(#filter0_dd_1266_30154)">
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M77.6 16C66.8273 16 57.2978 21.3233 51.4987 29.4829C49.605 29.0363 47.6301 28.8 45.6 28.8C31.4615 28.8 20 40.2615 20 54.4C20 68.5385 31.4615 80 45.6 80L45.62 80H109.6C121.971 80 132 69.9712 132 57.6C132 45.2288 121.971 35.2 109.6 35.2C108.721 35.2 107.854 35.2506 107.002 35.349C102.098 23.9677 90.7797 16 77.6 16Z"
                    fill="currentColor"
                    className="text-utility-brand-50"
                />
                <ellipse cx="45.6" cy="54.3998" rx="25.6" ry="25.6" fill="url(#paint0_linear_1266_30154)" />
                <circle cx="77.6" cy="48" r="32" fill="url(#paint1_linear_1266_30154)" />
                <ellipse cx="109.6" cy="57.6002" rx="22.4" ry="22.4" fill="url(#paint2_linear_1266_30154)" />
            </g>
            {/* Abstract circles */}
            <circle cx="21" cy="19" r="5" fill="currentColor" className="text-utility-brand-100" />
            <circle cx="18" cy="109" r="7" fill="currentColor" className="text-utility-brand-100" />
            <circle cx="145" cy="35" r="7" fill="currentColor" className="text-utility-brand-100" />
            <circle cx="134" cy="8" r="4" fill="currentColor" className="text-utility-brand-100" />
            {/* Icon */}
            <g filter="url(#filter1_b_1266_30154)">
                <rect x="52" y="62" width="48" height="48" rx="24" fill="currentColor" className="text-utility-brand-700" fillOpacity="0.4" />
                <path
                    d="M70 90.9998C70 91.3511 70 91.5268 70.0157 91.6795C70.1457 92.9473 71.0626 93.9945 72.3021 94.291C72.4513 94.3267 72.6255 94.3499 72.9737 94.3963L79.5656 95.2753C81.442 95.5254 82.3803 95.6505 83.1084 95.361C83.7478 95.1068 84.2803 94.6406 84.6168 94.0405C85 93.3569 85 92.4104 85 90.5174V81.4823C85 79.5893 85 78.6428 84.6168 77.9592C84.2803 77.3591 83.7478 76.8929 83.1084 76.6387C82.3803 76.3491 81.442 76.4742 79.5656 76.7244L72.9737 77.6033C72.6255 77.6498 72.4514 77.673 72.3021 77.7087C71.0626 78.0052 70.1457 79.0524 70.0157 80.3202C70 80.4729 70 80.6485 70 80.9998M76 81.9998L80 85.9998M80 85.9998L76 89.9998M80 85.9998H67"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <defs>
                <filter id="filter0_dd_1266_30154" x="0" y="16" width="152" height="104" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect1_dropShadow_1266_30154" />
                    <feOffset dy="8" />
                    <feGaussianBlur stdDeviation="4" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1266_30154" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="4" operator="erode" in="SourceAlpha" result="effect2_dropShadow_1266_30154" />
                    <feOffset dy="20" />
                    <feGaussianBlur stdDeviation="12" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow_1266_30154" result="effect2_dropShadow_1266_30154" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_1266_30154" result="shape" />
                </filter>
                <filter id="filter1_b_1266_30154" x="44" y="54" width="64" height="64" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feGaussianBlur in="BackgroundImageFix" stdDeviation="4" />
                    <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_1266_30154" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_1266_30154" result="shape" />
                </filter>
                <linearGradient id="paint0_linear_1266_30154" x1="25.9429" y1="37.4855" x2="71.2" y2="79.9998" gradientUnits="userSpaceOnUse">
                    <stop stopColor="currentColor" className="text-utility-brand-200" />
                    <stop offset="0.350715" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="paint1_linear_1266_30154" x1="53.0286" y1="26.8571" x2="109.6" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="currentColor" className="text-utility-brand-200" />
                    <stop offset="0.350715" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="paint2_linear_1266_30154" x1="92.4" y1="42.8002" x2="132" y2="80.0002" gradientUnits="userSpaceOnUse">
                    <stop stopColor="currentColor" className="text-utility-brand-200" />
                    <stop offset="0.350715" stopColor="white" stopOpacity="0" />
                </linearGradient>
            </defs>
        </svg>
    );
};

export const FlowPattern = () => {
    return (
        <svg className="w-48.5 md:w-74.5" viewBox="0 0 298 408" fill="none">
            <g>
                <line x1="203.24" y1="12.7244" x2="207.5" y2="1.01986" stroke="currentColor" strokeWidth="2" />
                <line x1="229.864" y1="12.1777" x2="236.092" y2="1.39079" stroke="currentColor" strokeWidth="2" />
                <line x1="256.656" y1="11.6453" x2="264.662" y2="2.10368" stroke="currentColor" strokeWidth="2" />
                <line x1="283.65" y1="10.7437" x2="293.192" y2="2.73735" stroke="currentColor" strokeWidth="2" />
                <line x1="17.7088" y1="12.2758" x2="8.16716" y2="4.26944" stroke="currentColor" strokeWidth="2" />
                <line x1="44.4605" y1="12.9309" x2="36.4542" y2="3.38926" stroke="currentColor" strokeWidth="2" />
                <line x1="71.0519" y1="13.1777" x2="64.8241" y2="2.39079" stroke="currentColor" strokeWidth="2" />
                <line x1="97.5291" y1="13.4084" x2="93.269" y2="1.7039" stroke="currentColor" strokeWidth="2" />
                <line x1="123.937" y1="13.6297" x2="121.774" y2="1.36324" stroke="currentColor" strokeWidth="2" />
                <line x1="150.324" y1="13.4561" x2="150.324" y2="1.00036" stroke="currentColor" strokeWidth="2" />
                <line x1="176.742" y1="13.2824" x2="178.905" y2="1.01594" stroke="currentColor" strokeWidth="2" />
                <line x1="175.217" y1="34.5222" x2="179.477" y2="22.8177" stroke="currentColor" strokeWidth="2" />
                <line x1="201.837" y1="33.9746" x2="208.065" y2="23.1877" stroke="currentColor" strokeWidth="2" />
                <line x1="228.628" y1="33.4431" x2="236.635" y2="23.9015" stroke="currentColor" strokeWidth="2" />
                <line x1="255.627" y1="32.5416" x2="265.168" y2="24.5352" stroke="currentColor" strokeWidth="2" />
                <line x1="282.859" y1="31.2736" x2="293.646" y2="25.0458" stroke="currentColor" strokeWidth="2" />
                <line x1="16.4371" y1="34.7287" x2="8.43071" y2="25.1871" stroke="currentColor" strokeWidth="2" />
                <line x1="43.0285" y1="34.9746" x2="36.8007" y2="24.1877" stroke="currentColor" strokeWidth="2" />
                <line x1="69.5017" y1="35.2063" x2="65.2416" y2="23.5018" stroke="currentColor" strokeWidth="2" />
                <line x1="95.9097" y1="35.4266" x2="93.7468" y2="23.1601" stroke="currentColor" strokeWidth="2" />
                <line x1="122.297" y1="35.2529" x2="122.297" y2="22.7972" stroke="currentColor" strokeWidth="2" />
                <line x1="148.718" y1="35.0793" x2="150.881" y2="22.8128" stroke="currentColor" strokeWidth="2" />
                <line x1="147.189" y1="56.3201" x2="151.449" y2="44.6156" stroke="currentColor" strokeWidth="2" />
                <line x1="173.814" y1="55.7725" x2="180.042" y2="44.9855" stroke="currentColor" strokeWidth="2" />
                <line x1="200.605" y1="55.24" x2="208.611" y2="45.6984" stroke="currentColor" strokeWidth="2" />
                <line x1="227.603" y1="54.3384" x2="237.145" y2="46.3321" stroke="currentColor" strokeWidth="2" />
                <line x1="254.836" y1="53.0705" x2="265.623" y2="46.8427" stroke="currentColor" strokeWidth="2" />
                <line x1="282.33" y1="52.2185" x2="294.034" y2="47.9584" stroke="currentColor" strokeWidth="2" />
                <line x1="15.0012" y1="56.7725" x2="8.77331" y2="45.9855" stroke="currentColor" strokeWidth="2" />
                <line x1="41.4783" y1="57.0041" x2="37.2182" y2="45.2996" stroke="currentColor" strokeWidth="2" />
                <line x1="67.8863" y1="57.2244" x2="65.7234" y2="44.958" stroke="currentColor" strokeWidth="2" />
                <line x1="94.2734" y1="57.0508" x2="94.2734" y2="44.5951" stroke="currentColor" strokeWidth="2" />
                <line x1="120.691" y1="56.8771" x2="122.854" y2="44.6107" stroke="currentColor" strokeWidth="2" />
                <line x1="119.166" y1="78.117" x2="123.426" y2="66.4124" stroke="currentColor" strokeWidth="2" />
                <line x1="145.786" y1="77.5703" x2="152.014" y2="66.7834" stroke="currentColor" strokeWidth="2" />
                <line x1="172.578" y1="77.0379" x2="180.584" y2="67.4963" stroke="currentColor" strokeWidth="2" />
                <line x1="199.576" y1="76.1363" x2="209.118" y2="68.1299" stroke="currentColor" strokeWidth="2" />
                <line x1="226.812" y1="74.8683" x2="237.599" y2="68.6405" stroke="currentColor" strokeWidth="2" />
                <line x1="254.306" y1="74.0164" x2="266.011" y2="69.7563" stroke="currentColor" strokeWidth="2" />
                <line x1="282.08" y1="72.8033" x2="294.347" y2="70.6404" stroke="currentColor" strokeWidth="2" />
                <line x1="13.4509" y1="78.801" x2="9.19083" y2="67.0965" stroke="currentColor" strokeWidth="2" />
                <line x1="39.8589" y1="79.0223" x2="37.696" y2="66.7558" stroke="currentColor" strokeWidth="2" />
                <line x1="66.2461" y1="78.8486" x2="66.2461" y2="66.3929" stroke="currentColor" strokeWidth="2" />
                <line x1="92.6675" y1="78.675" x2="94.8304" y2="66.4085" stroke="currentColor" strokeWidth="2" />
                <line x1="91.1384" y1="99.9148" x2="95.3985" y2="88.2103" stroke="currentColor" strokeWidth="2" />
                <line x1="117.763" y1="99.3672" x2="123.991" y2="88.5802" stroke="currentColor" strokeWidth="2" />
                <line x1="144.554" y1="98.8357" x2="152.561" y2="89.2941" stroke="currentColor" strokeWidth="2" />
                <line x1="171.553" y1="97.9332" x2="181.094" y2="89.9268" stroke="currentColor" strokeWidth="2" />
                <line x1="198.785" y1="96.6662" x2="209.572" y2="90.4384" stroke="currentColor" strokeWidth="2" />
                <line x1="226.279" y1="95.8132" x2="237.984" y2="91.5531" stroke="currentColor" strokeWidth="2" />
                <line x1="254.053" y1="94.6011" x2="266.319" y2="92.4382" stroke="currentColor" strokeWidth="2" />
                <line x1="11.8355" y1="100.819" x2="9.6726" y2="88.5527" stroke="currentColor" strokeWidth="2" />
                <line x1="38.2227" y1="100.646" x2="38.2227" y2="88.1898" stroke="currentColor" strokeWidth="2" />
                <line x1="64.6402" y1="100.472" x2="66.8031" y2="88.2054" stroke="currentColor" strokeWidth="2" />
                <line x1="297.68" y1="95.418" x2="285.224" y2="95.418" stroke="currentColor" strokeWidth="2" />
                <line x1="63.115" y1="121.712" x2="67.3751" y2="110.007" stroke="currentColor" strokeWidth="2" />
                <line x1="89.7355" y1="121.165" x2="95.9634" y2="110.378" stroke="currentColor" strokeWidth="2" />
                <line x1="116.527" y1="120.633" x2="124.533" y2="111.091" stroke="currentColor" strokeWidth="2" />
                <line x1="143.525" y1="119.731" x2="153.067" y2="111.725" stroke="currentColor" strokeWidth="2" />
                <line x1="170.762" y1="118.463" x2="181.549" y2="112.235" stroke="currentColor" strokeWidth="2" />
                <line x1="198.256" y1="117.611" x2="209.96" y2="113.351" stroke="currentColor" strokeWidth="2" />
                <line x1="226.029" y1="116.398" x2="238.296" y2="114.235" stroke="currentColor" strokeWidth="2" />
                <line x1="10.1953" y1="122.443" x2="10.1953" y2="109.988" stroke="currentColor" strokeWidth="2" />
                <line x1="36.6168" y1="122.27" x2="38.7797" y2="110.003" stroke="currentColor" strokeWidth="2" />
                <line x1="269.652" y1="117.216" x2="257.197" y2="117.216" stroke="currentColor" strokeWidth="2" />
                <line x1="297.365" y1="118.368" x2="285.099" y2="116.205" stroke="currentColor" strokeWidth="2" />
                <line x1="35.0877" y1="143.51" x2="39.3478" y2="131.805" stroke="currentColor" strokeWidth="2" />
                <line x1="61.7121" y1="142.962" x2="67.9399" y2="132.175" stroke="currentColor" strokeWidth="2" />
                <line x1="88.5035" y1="142.43" x2="96.5099" y2="132.889" stroke="currentColor" strokeWidth="2" />
                <line x1="115.502" y1="141.529" x2="125.043" y2="133.523" stroke="currentColor" strokeWidth="2" />
                <line x1="142.734" y1="140.261" x2="153.521" y2="134.033" stroke="currentColor" strokeWidth="2" />
                <line x1="170.228" y1="139.409" x2="181.933" y2="135.149" stroke="currentColor" strokeWidth="2" />
                <line x1="198.002" y1="138.196" x2="210.269" y2="136.033" stroke="currentColor" strokeWidth="2" />
                <line x1="8.58941" y1="144.068" x2="10.7523" y2="131.801" stroke="currentColor" strokeWidth="2" />
                <line x1="241.629" y1="139.013" x2="229.173" y2="139.013" stroke="currentColor" strokeWidth="2" />
                <line x1="269.338" y1="140.165" x2="257.072" y2="138.003" stroke="currentColor" strokeWidth="2" />
                <line x1="296.775" y1="141.288" x2="285.071" y2="137.028" stroke="currentColor" strokeWidth="2" />
                <line x1="7.06421" y1="165.307" x2="11.3243" y2="153.603" stroke="currentColor" strokeWidth="2" />
                <line x1="33.6848" y1="164.76" x2="39.9126" y2="153.973" stroke="currentColor" strokeWidth="2" />
                <line x1="60.4761" y1="164.227" x2="68.4825" y2="154.686" stroke="currentColor" strokeWidth="2" />
                <line x1="87.4744" y1="163.326" x2="97.016" y2="155.319" stroke="currentColor" strokeWidth="2" />
                <line x1="114.711" y1="162.058" x2="125.498" y2="155.83" stroke="currentColor" strokeWidth="2" />
                <line x1="142.205" y1="161.206" x2="153.909" y2="156.946" stroke="currentColor" strokeWidth="2" />
                <line x1="169.979" y1="159.994" x2="182.245" y2="157.831" stroke="currentColor" strokeWidth="2" />
                <line x1="295.93" y1="163.79" x2="285.143" y2="157.562" stroke="currentColor" strokeWidth="2" />
                <line x1="213.605" y1="160.811" x2="201.15" y2="160.811" stroke="currentColor" strokeWidth="2" />
                <line x1="241.315" y1="161.963" x2="229.048" y2="159.8" stroke="currentColor" strokeWidth="2" />
                <line x1="268.748" y1="163.085" x2="257.043" y2="158.825" stroke="currentColor" strokeWidth="2" />
                <line x1="5.66132" y1="186.558" x2="11.8892" y2="175.771" stroke="currentColor" strokeWidth="2" />
                <line x1="32.4527" y1="186.025" x2="40.4591" y2="176.484" stroke="currentColor" strokeWidth="2" />
                <line x1="59.451" y1="185.124" x2="68.9926" y2="177.117" stroke="currentColor" strokeWidth="2" />
                <line x1="86.6836" y1="183.856" x2="97.4705" y2="177.628" stroke="currentColor" strokeWidth="2" />
                <line x1="114.178" y1="183.004" x2="125.882" y2="178.744" stroke="currentColor" strokeWidth="2" />
                <line x1="141.951" y1="181.791" x2="154.218" y2="179.628" stroke="currentColor" strokeWidth="2" />
                <line x1="267.902" y1="185.588" x2="257.115" y2="179.36" stroke="currentColor" strokeWidth="2" />
                <line x1="294.853" y1="186.656" x2="285.312" y2="178.649" stroke="currentColor" strokeWidth="2" />
                <line x1="185.578" y1="182.607" x2="173.122" y2="182.607" stroke="currentColor" strokeWidth="2" />
                <line x1="213.287" y1="183.76" x2="201.021" y2="181.597" stroke="currentColor" strokeWidth="2" />
                <line x1="240.724" y1="184.883" x2="229.02" y2="180.623" stroke="currentColor" strokeWidth="2" />
                <line x1="4.42536" y1="207.823" x2="12.4317" y2="198.281" stroke="currentColor" strokeWidth="2" />
                <line x1="31.4236" y1="206.92" x2="40.9652" y2="198.914" stroke="currentColor" strokeWidth="2" />
                <line x1="58.6602" y1="205.654" x2="69.4471" y2="199.426" stroke="currentColor" strokeWidth="2" />
                <line x1="86.1541" y1="204.802" x2="97.8586" y2="200.541" stroke="currentColor" strokeWidth="2" />
                <line x1="113.928" y1="203.588" x2="126.194" y2="201.426" stroke="currentColor" strokeWidth="2" />
                <line x1="239.879" y1="207.386" x2="229.092" y2="201.158" stroke="currentColor" strokeWidth="2" />
                <line x1="266.826" y1="208.453" x2="257.284" y2="200.446" stroke="currentColor" strokeWidth="2" />
                <line x1="293.578" y1="209.109" x2="285.571" y2="199.567" stroke="currentColor" strokeWidth="2" />
                <line x1="157.555" y1="204.405" x2="145.099" y2="204.405" stroke="currentColor" strokeWidth="2" />
                <line x1="185.264" y1="205.558" x2="172.997" y2="203.395" stroke="currentColor" strokeWidth="2" />
                <line x1="212.701" y1="206.681" x2="200.996" y2="202.421" stroke="currentColor" strokeWidth="2" />
                <line x1="3.40018" y1="228.718" x2="12.9418" y2="220.712" stroke="currentColor" strokeWidth="2" />
                <line x1="30.6328" y1="227.45" x2="41.4198" y2="221.223" stroke="currentColor" strokeWidth="2" />
                <line x1="58.1267" y1="226.598" x2="69.8313" y2="222.338" stroke="currentColor" strokeWidth="2" />
                <line x1="85.9006" y1="225.385" x2="98.167" y2="223.222" stroke="currentColor" strokeWidth="2" />
                <line x1="211.852" y1="229.182" x2="201.065" y2="222.955" stroke="currentColor" strokeWidth="2" />
                <line x1="238.803" y1="230.25" x2="229.261" y2="222.244" stroke="currentColor" strokeWidth="2" />
                <line x1="265.55" y1="230.905" x2="257.544" y2="221.364" stroke="currentColor" strokeWidth="2" />
                <line x1="292.146" y1="231.152" x2="285.918" y2="220.365" stroke="currentColor" strokeWidth="2" />
                <line x1="129.527" y1="226.203" x2="117.072" y2="226.203" stroke="currentColor" strokeWidth="2" />
                <line x1="157.237" y1="227.355" x2="144.97" y2="225.192" stroke="currentColor" strokeWidth="2" />
                <line x1="184.674" y1="228.478" x2="172.969" y2="224.218" stroke="currentColor" strokeWidth="2" />
                <line x1="2.60938" y1="249.248" x2="13.3963" y2="243.02" stroke="currentColor" strokeWidth="2" />
                <line x1="30.1033" y1="248.396" x2="41.8078" y2="244.136" stroke="currentColor" strokeWidth="2" />
                <line x1="57.8771" y1="247.183" x2="70.1436" y2="245.02" stroke="currentColor" strokeWidth="2" />
                <line x1="183.828" y1="250.98" x2="173.041" y2="244.752" stroke="currentColor" strokeWidth="2" />
                <line x1="210.775" y1="252.048" x2="201.234" y2="244.042" stroke="currentColor" strokeWidth="2" />
                <line x1="237.527" y1="252.703" x2="229.521" y2="243.162" stroke="currentColor" strokeWidth="2" />
                <line x1="264.118" y1="252.949" x2="257.891" y2="242.162" stroke="currentColor" strokeWidth="2" />
                <line x1="290.595" y1="253.181" x2="286.335" y2="241.476" stroke="currentColor" strokeWidth="2" />
                <line x1="101.504" y1="248" x2="89.0482" y2="248" stroke="currentColor" strokeWidth="2" />
                <line x1="129.213" y1="249.153" x2="116.947" y2="246.99" stroke="currentColor" strokeWidth="2" />
                <line x1="156.65" y1="250.276" x2="144.946" y2="246.016" stroke="currentColor" strokeWidth="2" />
                <line x1="2.07595" y1="270.193" x2="13.7805" y2="265.933" stroke="currentColor" strokeWidth="2" />
                <line x1="29.8498" y1="268.981" x2="42.1163" y2="266.818" stroke="currentColor" strokeWidth="2" />
                <line x1="155.801" y1="272.778" x2="145.014" y2="266.55" stroke="currentColor" strokeWidth="2" />
                <line x1="182.752" y1="273.845" x2="173.21" y2="265.839" stroke="currentColor" strokeWidth="2" />
                <line x1="209.503" y1="274.5" x2="201.497" y2="264.959" stroke="currentColor" strokeWidth="2" />
                <line x1="236.095" y1="274.747" x2="229.867" y2="263.96" stroke="currentColor" strokeWidth="2" />
                <line x1="262.568" y1="274.979" x2="258.308" y2="263.274" stroke="currentColor" strokeWidth="2" />
                <line x1="288.976" y1="275.199" x2="286.813" y2="262.933" stroke="currentColor" strokeWidth="2" />
                <line x1="73.4766" y1="269.798" x2="61.0209" y2="269.798" stroke="currentColor" strokeWidth="2" />
                <line x1="101.186" y1="270.951" x2="88.9193" y2="268.788" stroke="currentColor" strokeWidth="2" />
                <line x1="128.623" y1="272.073" x2="116.918" y2="267.812" stroke="currentColor" strokeWidth="2" />
                <line x1="1.82635" y1="290.778" x2="14.0928" y2="288.615" stroke="currentColor" strokeWidth="2" />
                <line x1="127.777" y1="294.575" x2="116.99" y2="288.347" stroke="currentColor" strokeWidth="2" />
                <line x1="154.724" y1="295.643" x2="145.183" y2="287.637" stroke="currentColor" strokeWidth="2" />
                <line x1="181.476" y1="296.298" x2="173.47" y2="286.756" stroke="currentColor" strokeWidth="2" />
                <line x1="208.068" y1="296.545" x2="201.84" y2="285.758" stroke="currentColor" strokeWidth="2" />
                <line x1="234.545" y1="296.776" x2="230.285" y2="285.071" stroke="currentColor" strokeWidth="2" />
                <line x1="260.953" y1="296.997" x2="258.79" y2="284.73" stroke="currentColor" strokeWidth="2" />
                <line x1="287.34" y1="296.823" x2="287.34" y2="284.368" stroke="currentColor" strokeWidth="2" />
                <line x1="45.4531" y1="291.595" x2="32.9974" y2="291.595" stroke="currentColor" strokeWidth="2" />
                <line x1="73.1623" y1="292.748" x2="60.8958" y2="290.585" stroke="currentColor" strokeWidth="2" />
                <line x1="100.599" y1="293.87" x2="88.8949" y2="289.61" stroke="currentColor" strokeWidth="2" />
                <line x1="99.75" y1="316.373" x2="88.9631" y2="310.145" stroke="currentColor" strokeWidth="2" />
                <line x1="126.701" y1="317.44" x2="117.159" y2="309.434" stroke="currentColor" strokeWidth="2" />
                <line x1="153.453" y1="318.096" x2="145.446" y2="308.554" stroke="currentColor" strokeWidth="2" />
                <line x1="180.044" y1="318.342" x2="173.816" y2="307.555" stroke="currentColor" strokeWidth="2" />
                <line x1="206.517" y1="318.573" x2="202.257" y2="306.869" stroke="currentColor" strokeWidth="2" />
                <line x1="232.925" y1="318.794" x2="230.762" y2="306.527" stroke="currentColor" strokeWidth="2" />
                <line x1="259.312" y1="318.62" x2="259.312" y2="306.164" stroke="currentColor" strokeWidth="2" />
                <line x1="285.734" y1="318.446" x2="287.897" y2="306.18" stroke="currentColor" strokeWidth="2" />
                <line x1="17.4258" y1="313.393" x2="4.97009" y2="313.393" stroke="currentColor" strokeWidth="2" />
                <line x1="45.1349" y1="314.545" x2="32.8685" y2="312.382" stroke="currentColor" strokeWidth="2" />
                <line x1="72.572" y1="315.668" x2="60.8675" y2="311.408" stroke="currentColor" strokeWidth="2" />
                <line x1="284.205" y1="339.686" x2="288.465" y2="327.982" stroke="currentColor" strokeWidth="2" />
                <line x1="71.7266" y1="338.17" x2="60.9396" y2="331.942" stroke="currentColor" strokeWidth="2" />
                <line x1="98.6736" y1="339.238" x2="89.132" y2="331.231" stroke="currentColor" strokeWidth="2" />
                <line x1="125.425" y1="339.893" x2="117.419" y2="330.351" stroke="currentColor" strokeWidth="2" />
                <line x1="152.017" y1="340.14" x2="145.789" y2="329.353" stroke="currentColor" strokeWidth="2" />
                <line x1="178.494" y1="340.37" x2="174.234" y2="328.666" stroke="currentColor" strokeWidth="2" />
                <line x1="204.902" y1="340.592" x2="202.739" y2="328.325" stroke="currentColor" strokeWidth="2" />
                <line x1="231.289" y1="340.418" x2="231.289" y2="327.962" stroke="currentColor" strokeWidth="2" />
                <line x1="257.707" y1="340.244" x2="259.87" y2="327.978" stroke="currentColor" strokeWidth="2" />
                <line x1="17.1115" y1="336.342" x2="4.84504" y2="334.179" stroke="currentColor" strokeWidth="2" />
                <line x1="44.5486" y1="337.465" x2="32.8441" y2="333.205" stroke="currentColor" strokeWidth="2" />
                <line x1="256.181" y1="361.484" x2="260.441" y2="349.78" stroke="currentColor" strokeWidth="2" />
                <line x1="282.802" y1="360.937" x2="289.03" y2="350.15" stroke="currentColor" strokeWidth="2" />
                <line x1="43.6992" y1="359.968" x2="32.9123" y2="353.74" stroke="currentColor" strokeWidth="2" />
                <line x1="70.6502" y1="361.036" x2="61.1086" y2="353.029" stroke="currentColor" strokeWidth="2" />
                <line x1="97.4019" y1="361.691" x2="89.3956" y2="352.149" stroke="currentColor" strokeWidth="2" />
                <line x1="123.993" y1="361.937" x2="117.766" y2="351.15" stroke="currentColor" strokeWidth="2" />
                <line x1="150.467" y1="362.168" x2="146.206" y2="350.464" stroke="currentColor" strokeWidth="2" />
                <line x1="176.875" y1="362.389" x2="174.712" y2="350.123" stroke="currentColor" strokeWidth="2" />
                <line x1="203.262" y1="362.216" x2="203.262" y2="349.76" stroke="currentColor" strokeWidth="2" />
                <line x1="229.683" y1="362.042" x2="231.846" y2="349.776" stroke="currentColor" strokeWidth="2" />
                <line x1="16.5213" y1="359.263" x2="4.81674" y2="355.003" stroke="currentColor" strokeWidth="2" />
                <line x1="228.154" y1="383.282" x2="232.414" y2="371.577" stroke="currentColor" strokeWidth="2" />
                <line x1="254.779" y1="382.734" x2="261.006" y2="371.947" stroke="currentColor" strokeWidth="2" />
                <line x1="281.57" y1="382.202" x2="289.576" y2="372.66" stroke="currentColor" strokeWidth="2" />
                <line x1="15.6758" y1="381.765" x2="4.88883" y2="375.538" stroke="currentColor" strokeWidth="2" />
                <line x1="42.6228" y1="382.832" x2="33.0812" y2="374.826" stroke="currentColor" strokeWidth="2" />
                <line x1="69.3746" y1="383.488" x2="61.3682" y2="373.946" stroke="currentColor" strokeWidth="2" />
                <line x1="95.966" y1="383.734" x2="89.7382" y2="372.947" stroke="currentColor" strokeWidth="2" />
                <line x1="122.443" y1="383.966" x2="118.183" y2="372.262" stroke="currentColor" strokeWidth="2" />
                <line x1="148.851" y1="384.186" x2="146.688" y2="371.92" stroke="currentColor" strokeWidth="2" />
                <line x1="175.238" y1="384.013" x2="175.238" y2="371.557" stroke="currentColor" strokeWidth="2" />
                <line x1="201.656" y1="383.839" x2="203.819" y2="371.573" stroke="currentColor" strokeWidth="2" />
                <line x1="200.131" y1="405.079" x2="204.391" y2="393.374" stroke="currentColor" strokeWidth="2" />
                <line x1="226.751" y1="404.532" x2="232.979" y2="393.745" stroke="currentColor" strokeWidth="2" />
                <line x1="253.543" y1="404" x2="261.549" y2="394.458" stroke="currentColor" strokeWidth="2" />
                <line x1="280.541" y1="403.098" x2="290.082" y2="395.092" stroke="currentColor" strokeWidth="2" />
                <line x1="14.5994" y1="404.63" x2="5.05778" y2="396.624" stroke="currentColor" strokeWidth="2" />
                <line x1="41.3511" y1="405.285" x2="33.3448" y2="395.744" stroke="currentColor" strokeWidth="2" />
                <line x1="67.9426" y1="405.532" x2="61.7147" y2="394.745" stroke="currentColor" strokeWidth="2" />
                <line x1="94.4158" y1="405.763" x2="90.1557" y2="394.058" stroke="currentColor" strokeWidth="2" />
                <line x1="120.824" y1="405.984" x2="118.661" y2="393.718" stroke="currentColor" strokeWidth="2" />
                <line x1="147.211" y1="405.811" x2="147.211" y2="393.355" stroke="currentColor" strokeWidth="2" />
                <line x1="173.632" y1="405.637" x2="175.795" y2="393.37" stroke="currentColor" strokeWidth="2" />
            </g>
        </svg>
    );
};

export const StatsCardMockup = (props: SVGProps<SVGSVGElement>) => {
    return (
        <svg width="508" height="340" viewBox="0 0 508 340" fill="none" {...props}>
            <g filter="url(#filter0_d_1259_334)">
                <rect x="36" y="12" width="432" height="260" rx="12" fill="white" />
                <path
                    d="M63.6662 36.8182V43.3906C63.6662 44.7727 62.7116 45.767 61.1605 45.767C59.6143 45.767 58.6548 44.7727 58.6548 43.3906V36.8182H57.1186V43.5149C57.1186 45.6527 58.7195 47.169 61.1605 47.169C63.6016 47.169 65.2074 45.6527 65.2074 43.5149V36.8182H63.6662ZM73.0439 41.228C72.7356 40.0398 71.8059 39.2642 70.1554 39.2642C68.4302 39.2642 67.2072 40.174 67.2072 41.5263C67.2072 42.6101 67.8635 43.331 69.2953 43.6491L70.5879 43.9325C71.3237 44.0966 71.6667 44.4247 71.6667 44.902C71.6667 45.4936 71.0353 45.956 70.0609 45.956C69.171 45.956 68.5993 45.5732 68.4203 44.8224L66.9835 45.0412C67.2321 46.3935 68.3556 47.1541 70.0708 47.1541C71.9153 47.1541 73.193 46.1747 73.193 44.7926C73.193 43.7138 72.5069 43.0476 71.1049 42.7244L69.8919 42.446C69.0517 42.2472 68.6887 41.9638 68.6937 41.4467C68.6887 40.8601 69.3251 40.4425 70.1703 40.4425C71.095 40.4425 71.5225 40.9545 71.6966 41.4666L73.0439 41.228ZM78.1186 47.1541C79.7841 47.1541 80.9624 46.3338 81.3004 45.0909L79.8935 44.8374C79.625 45.5582 78.9787 45.9261 78.1335 45.9261C76.8608 45.9261 76.0057 45.1009 75.9659 43.6293H81.3949V43.1023C81.3949 40.343 79.7443 39.2642 78.0142 39.2642C75.8864 39.2642 74.4844 40.8849 74.4844 43.2315C74.4844 45.603 75.8665 47.1541 78.1186 47.1541ZM75.9709 42.5156C76.0305 41.4318 76.8161 40.4922 78.0241 40.4922C79.1776 40.4922 79.9332 41.3473 79.9382 42.5156H75.9709ZM83.0442 47H84.5307V42.3366C84.5307 41.3374 85.3013 40.6165 86.3553 40.6165C86.6635 40.6165 87.0115 40.6712 87.1309 40.706V39.2841C86.9817 39.2642 86.6884 39.2493 86.4995 39.2493C85.6046 39.2493 84.839 39.7564 84.5605 40.5767H84.481V39.3636H83.0442V47ZM94.1396 41.228C93.8313 40.0398 92.9016 39.2642 91.2511 39.2642C89.5259 39.2642 88.3029 40.174 88.3029 41.5263C88.3029 42.6101 88.9592 43.331 90.391 43.6491L91.6836 43.9325C92.4194 44.0966 92.7624 44.4247 92.7624 44.902C92.7624 45.4936 92.131 45.956 91.1566 45.956C90.2667 45.956 89.695 45.5732 89.516 44.8224L88.0792 45.0412C88.3278 46.3935 89.4513 47.1541 91.1665 47.1541C93.011 47.1541 94.2887 46.1747 94.2887 44.7926C94.2887 43.7138 93.6026 43.0476 92.2006 42.7244L90.9876 42.446C90.1474 42.2472 89.7844 41.9638 89.7894 41.4467C89.7844 40.8601 90.4208 40.4425 91.266 40.4425C92.1907 40.4425 92.6183 40.9545 92.7923 41.4666L94.1396 41.228ZM102.845 47.1541C104.998 47.1541 106.404 45.5781 106.404 43.2166C106.404 40.8402 104.998 39.2642 102.845 39.2642C100.692 39.2642 99.2852 40.8402 99.2852 43.2166C99.2852 45.5781 100.692 47.1541 102.845 47.1541ZM102.85 45.9062C101.443 45.9062 100.787 44.6783 100.787 43.2116C100.787 41.75 101.443 40.5071 102.85 40.5071C104.247 40.5071 104.903 41.75 104.903 43.2116C104.903 44.6783 104.247 45.9062 102.85 45.9062ZM114.323 39.3636H112.727L110.798 45.2401H110.719L108.785 39.3636H107.189L109.963 47H111.554L114.323 39.3636ZM118.738 47.1541C120.403 47.1541 121.581 46.3338 121.92 45.0909L120.513 44.8374C120.244 45.5582 119.598 45.9261 118.753 45.9261C117.48 45.9261 116.625 45.1009 116.585 43.6293H122.014V43.1023C122.014 40.343 120.363 39.2642 118.633 39.2642C116.506 39.2642 115.104 40.8849 115.104 43.2315C115.104 45.603 116.486 47.1541 118.738 47.1541ZM116.59 42.5156C116.65 41.4318 117.435 40.4922 118.643 40.4922C119.797 40.4922 120.552 41.3473 120.557 42.5156H116.59ZM123.663 47H125.15V42.3366C125.15 41.3374 125.92 40.6165 126.974 40.6165C127.283 40.6165 127.631 40.6712 127.75 40.706V39.2841C127.601 39.2642 127.308 39.2493 127.119 39.2493C126.224 39.2493 125.458 39.7564 125.18 40.5767H125.1V39.3636H123.663V47ZM136.306 39.3636H134.74V37.5341H133.254V39.3636H132.135V40.5568H133.254V45.0661C133.249 46.4531 134.308 47.1243 135.481 47.0994C135.953 47.0945 136.271 47.005 136.445 46.9403L136.177 45.7124C136.077 45.7322 135.893 45.777 135.655 45.777C135.173 45.777 134.74 45.6179 134.74 44.7578V40.5568H136.306V39.3636ZM137.95 47H139.437V39.3636H137.95V47ZM138.701 38.1854C139.213 38.1854 139.641 37.7876 139.641 37.3004C139.641 36.8132 139.213 36.4105 138.701 36.4105C138.184 36.4105 137.762 36.8132 137.762 37.3004C137.762 37.7876 138.184 38.1854 138.701 38.1854ZM141.437 47H142.923V42.2919C142.923 41.2628 143.644 40.5469 144.489 40.5469C145.315 40.5469 145.886 41.0938 145.886 41.924V47H147.368V42.1328C147.368 41.2131 147.93 40.5469 148.899 40.5469C149.685 40.5469 150.331 40.9844 150.331 42.0185V47H151.817V41.8793C151.817 40.1342 150.843 39.2642 149.461 39.2642C148.362 39.2642 147.537 39.7912 147.169 40.6065H147.089C146.756 39.7713 146.055 39.2642 145.036 39.2642C144.027 39.2642 143.276 39.7663 142.958 40.6065H142.864V39.3636H141.437V47ZM157.101 47.1541C158.767 47.1541 159.945 46.3338 160.283 45.0909L158.876 44.8374C158.607 45.5582 157.961 45.9261 157.116 45.9261C155.843 45.9261 154.988 45.1009 154.948 43.6293H160.377V43.1023C160.377 40.343 158.727 39.2642 156.997 39.2642C154.869 39.2642 153.467 40.8849 153.467 43.2315C153.467 45.603 154.849 47.1541 157.101 47.1541ZM154.953 42.5156C155.013 41.4318 155.798 40.4922 157.007 40.4922C158.16 40.4922 158.916 41.3473 158.921 42.5156H154.953Z"
                    fill="currentColor"
                    className="text-primary"
                />
                <line x1="56.5" y1="62.5" x2="447.5" y2="62.5" stroke="currentColor" className="text-utility-brand-100" strokeLinecap="round" />
                <line x1="56.5" y1="97" x2="447.5" y2="97" stroke="currentColor" className="text-utility-brand-100" strokeLinecap="round" />
                <line x1="56.5" y1="129" x2="447.5" y2="129" stroke="currentColor" className="text-utility-brand-100" strokeLinecap="round" />
                <line x1="56.5" y1="161" x2="447.5" y2="161" stroke="currentColor" className="text-utility-brand-100" strokeLinecap="round" />
                <line x1="56.5" y1="193" x2="447.5" y2="193" stroke="currentColor" className="text-utility-brand-100" strokeLinecap="round" />
                <line x1="56.5" y1="225" x2="447.5" y2="225" stroke="currentColor" className="text-utility-brand-100" strokeLinecap="round" />
                <path
                    d="M69.1009 238.273H70.1577V244.511C70.1577 245.068 70.0554 245.541 69.8509 245.93C69.6463 246.32 69.358 246.615 68.9858 246.817C68.6136 247.018 68.1747 247.119 67.669 247.119C67.1918 247.119 66.767 247.033 66.3949 246.859C66.0227 246.683 65.7301 246.433 65.517 246.109C65.304 245.786 65.1974 245.401 65.1974 244.955H66.2372C66.2372 245.202 66.2983 245.418 66.4205 245.602C66.5455 245.784 66.7159 245.926 66.9318 246.028C67.1477 246.131 67.3935 246.182 67.669 246.182C67.973 246.182 68.2315 246.118 68.4446 245.99C68.6577 245.862 68.8196 245.675 68.9304 245.428C69.044 245.178 69.1009 244.872 69.1009 244.511V238.273ZM74.0653 247.153C73.6506 247.153 73.2741 247.075 72.9361 246.919C72.598 246.76 72.3295 246.531 72.1307 246.233C71.9318 245.932 71.8324 245.568 71.8324 245.142C71.8324 244.767 71.9063 244.463 72.054 244.23C72.2017 243.994 72.3991 243.81 72.6463 243.676C72.8935 243.543 73.1662 243.443 73.4645 243.378C73.7656 243.31 74.0682 243.256 74.3722 243.216C74.7699 243.165 75.0923 243.126 75.3395 243.101C75.5895 243.072 75.7713 243.026 75.8849 242.96C76.0014 242.895 76.0597 242.781 76.0597 242.619V242.585C76.0597 242.165 75.9446 241.838 75.7145 241.605C75.4872 241.372 75.142 241.256 74.679 241.256C74.1989 241.256 73.8224 241.361 73.5497 241.571C73.277 241.781 73.0852 242.006 72.9744 242.244L72.0199 241.903C72.1903 241.506 72.4176 241.196 72.7017 240.974C72.9886 240.75 73.3011 240.594 73.6392 240.506C73.9801 240.415 74.3153 240.369 74.6449 240.369C74.8551 240.369 75.0966 240.395 75.3693 240.446C75.6449 240.494 75.9105 240.595 76.1662 240.749C76.4247 240.902 76.6392 241.134 76.8097 241.443C76.9801 241.753 77.0653 242.168 77.0653 242.688V247H76.0597V246.114H76.0085C75.9403 246.256 75.8267 246.408 75.6676 246.57C75.5085 246.732 75.2969 246.869 75.0327 246.983C74.7685 247.097 74.446 247.153 74.0653 247.153ZM74.2188 246.25C74.6165 246.25 74.9517 246.172 75.2244 246.016C75.5 245.859 75.7074 245.658 75.8466 245.411C75.9886 245.163 76.0597 244.903 76.0597 244.631V243.71C76.017 243.761 75.9233 243.808 75.7784 243.851C75.6364 243.891 75.4716 243.926 75.2841 243.957C75.0994 243.986 74.919 244.011 74.7429 244.034C74.5696 244.054 74.429 244.071 74.321 244.085C74.0597 244.119 73.8153 244.175 73.5881 244.251C73.3636 244.325 73.1818 244.437 73.0426 244.588C72.9063 244.736 72.8381 244.937 72.8381 245.193C72.8381 245.543 72.9673 245.807 73.2259 245.986C73.4872 246.162 73.8182 246.25 74.2188 246.25ZM79.9066 243.062V247H78.9009V240.455H79.8725V241.477H79.9577C80.1112 241.145 80.3441 240.878 80.6566 240.676C80.9691 240.472 81.3725 240.369 81.8668 240.369C82.31 240.369 82.6978 240.46 83.0302 240.642C83.3626 240.821 83.6211 241.094 83.8058 241.46C83.9904 241.824 84.0827 242.284 84.0827 242.841V247H83.0771V242.909C83.0771 242.395 82.9435 241.994 82.6765 241.707C82.4094 241.418 82.043 241.273 81.5771 241.273C81.256 241.273 80.9691 241.342 80.7163 241.482C80.4663 241.621 80.2688 241.824 80.1239 242.091C79.979 242.358 79.9066 242.682 79.9066 243.062Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M123.488 238.273H124.749L127.715 245.517H127.817L130.783 238.273H132.045V247H131.056V240.369H130.971L128.243 247H127.289L124.562 240.369H124.476V247H123.488V238.273ZM135.953 247.153C135.539 247.153 135.162 247.075 134.824 246.919C134.486 246.76 134.217 246.531 134.019 246.233C133.82 245.932 133.72 245.568 133.72 245.142C133.72 244.767 133.794 244.463 133.942 244.23C134.09 243.994 134.287 243.81 134.534 243.676C134.781 243.543 135.054 243.443 135.352 243.378C135.654 243.31 135.956 243.256 136.26 243.216C136.658 243.165 136.98 243.126 137.227 243.101C137.477 243.072 137.659 243.026 137.773 242.96C137.889 242.895 137.948 242.781 137.948 242.619V242.585C137.948 242.165 137.833 241.838 137.602 241.605C137.375 241.372 137.03 241.256 136.567 241.256C136.087 241.256 135.71 241.361 135.438 241.571C135.165 241.781 134.973 242.006 134.862 242.244L133.908 241.903C134.078 241.506 134.306 241.196 134.59 240.974C134.877 240.75 135.189 240.594 135.527 240.506C135.868 240.415 136.203 240.369 136.533 240.369C136.743 240.369 136.985 240.395 137.257 240.446C137.533 240.494 137.798 240.595 138.054 240.749C138.313 240.902 138.527 241.134 138.698 241.443C138.868 241.753 138.953 242.168 138.953 242.688V247H137.948V246.114H137.896C137.828 246.256 137.715 246.408 137.556 246.57C137.396 246.732 137.185 246.869 136.921 246.983C136.656 247.097 136.334 247.153 135.953 247.153ZM136.107 246.25C136.504 246.25 136.84 246.172 137.112 246.016C137.388 245.859 137.595 245.658 137.735 245.411C137.877 245.163 137.948 244.903 137.948 244.631V243.71C137.905 243.761 137.811 243.808 137.666 243.851C137.524 243.891 137.36 243.926 137.172 243.957C136.987 243.986 136.807 244.011 136.631 244.034C136.458 244.054 136.317 244.071 136.209 244.085C135.948 244.119 135.703 244.175 135.476 244.251C135.252 244.325 135.07 244.437 134.931 244.588C134.794 244.736 134.726 244.937 134.726 245.193C134.726 245.543 134.855 245.807 135.114 245.986C135.375 246.162 135.706 246.25 136.107 246.25ZM140.789 247V240.455H141.76V241.443H141.829C141.948 241.119 142.164 240.857 142.476 240.655C142.789 240.453 143.141 240.352 143.533 240.352C143.607 240.352 143.699 240.354 143.81 240.357C143.921 240.359 144.005 240.364 144.062 240.369V241.392C144.027 241.384 143.949 241.371 143.827 241.354C143.708 241.334 143.581 241.324 143.448 241.324C143.13 241.324 142.846 241.391 142.596 241.524C142.349 241.655 142.152 241.837 142.008 242.07C141.866 242.3 141.795 242.562 141.795 242.858V247H140.789Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M182.841 238.273H184.102L187.068 245.517H187.17L190.136 238.273H191.398V247H190.409V240.369H190.324L187.596 247H186.642L183.915 240.369H183.829V247H182.841V238.273ZM195.306 247.153C194.892 247.153 194.515 247.075 194.177 246.919C193.839 246.76 193.571 246.531 193.372 246.233C193.173 245.932 193.073 245.568 193.073 245.142C193.073 244.767 193.147 244.463 193.295 244.23C193.443 243.994 193.64 243.81 193.887 243.676C194.134 243.543 194.407 243.443 194.705 243.378C195.007 243.31 195.309 243.256 195.613 243.216C196.011 243.165 196.333 243.126 196.58 243.101C196.83 243.072 197.012 243.026 197.126 242.96C197.242 242.895 197.301 242.781 197.301 242.619V242.585C197.301 242.165 197.186 241.838 196.955 241.605C196.728 241.372 196.383 241.256 195.92 241.256C195.44 241.256 195.063 241.361 194.791 241.571C194.518 241.781 194.326 242.006 194.215 242.244L193.261 241.903C193.431 241.506 193.659 241.196 193.943 240.974C194.23 240.75 194.542 240.594 194.88 240.506C195.221 240.415 195.556 240.369 195.886 240.369C196.096 240.369 196.338 240.395 196.61 240.446C196.886 240.494 197.151 240.595 197.407 240.749C197.666 240.902 197.88 241.134 198.051 241.443C198.221 241.753 198.306 242.168 198.306 242.688V247H197.301V246.114H197.249C197.181 246.256 197.068 246.408 196.909 246.57C196.749 246.732 196.538 246.869 196.274 246.983C196.009 247.097 195.687 247.153 195.306 247.153ZM195.46 246.25C195.857 246.25 196.193 246.172 196.465 246.016C196.741 245.859 196.948 245.658 197.088 245.411C197.23 245.163 197.301 244.903 197.301 244.631V243.71C197.258 243.761 197.164 243.808 197.019 243.851C196.877 243.891 196.713 243.926 196.525 243.957C196.34 243.986 196.16 244.011 195.984 244.034C195.811 244.054 195.67 244.071 195.562 244.085C195.301 244.119 195.056 244.175 194.829 244.251C194.605 244.325 194.423 244.437 194.284 244.588C194.147 244.736 194.079 244.937 194.079 245.193C194.079 245.543 194.208 245.807 194.467 245.986C194.728 246.162 195.059 246.25 195.46 246.25ZM200.555 249.455C200.385 249.455 200.233 249.44 200.099 249.412C199.966 249.386 199.873 249.361 199.822 249.335L200.078 248.449C200.322 248.511 200.538 248.534 200.726 248.517C200.913 248.5 201.079 248.416 201.224 248.266C201.372 248.118 201.507 247.878 201.629 247.545L201.817 247.034L199.396 240.455H200.487L202.294 245.67H202.362L204.169 240.455H205.26L202.481 247.955C202.356 248.293 202.202 248.572 202.017 248.794C201.832 249.018 201.618 249.185 201.373 249.293C201.132 249.401 200.859 249.455 200.555 249.455Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M248.062 238.273H249.119V244.511C249.119 245.068 249.016 245.541 248.812 245.93C248.607 246.32 248.319 246.615 247.947 246.817C247.575 247.018 247.136 247.119 246.63 247.119C246.153 247.119 245.728 247.033 245.356 246.859C244.984 246.683 244.691 246.433 244.478 246.109C244.265 245.786 244.158 245.401 244.158 244.955H245.198C245.198 245.202 245.259 245.418 245.381 245.602C245.506 245.784 245.677 245.926 245.893 246.028C246.109 246.131 246.354 246.182 246.63 246.182C246.934 246.182 247.192 246.118 247.406 245.99C247.619 245.862 247.781 245.675 247.891 245.428C248.005 245.178 248.062 244.872 248.062 244.511V238.273ZM255.225 244.324V240.455H256.231V247H255.225V245.892H255.157C255.004 246.224 254.765 246.507 254.441 246.74C254.117 246.97 253.708 247.085 253.214 247.085C252.805 247.085 252.441 246.996 252.123 246.817C251.805 246.635 251.555 246.362 251.373 245.999C251.191 245.632 251.1 245.17 251.1 244.614V240.455H252.106V244.545C252.106 245.023 252.239 245.403 252.506 245.688C252.776 245.972 253.12 246.114 253.538 246.114C253.788 246.114 254.042 246.05 254.3 245.922C254.562 245.794 254.781 245.598 254.957 245.334C255.136 245.07 255.225 244.733 255.225 244.324ZM259.078 238.273V247H258.073V238.273H259.078Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M303.214 240.455C303.162 240.023 302.955 239.688 302.591 239.449C302.228 239.21 301.782 239.091 301.253 239.091C300.867 239.091 300.529 239.153 300.239 239.278C299.952 239.403 299.728 239.575 299.566 239.794C299.407 240.013 299.327 240.261 299.327 240.54C299.327 240.773 299.383 240.973 299.493 241.141C299.607 241.305 299.752 241.443 299.928 241.554C300.104 241.662 300.289 241.751 300.482 241.822C300.675 241.891 300.853 241.946 301.015 241.989L301.901 242.227C302.128 242.287 302.381 242.369 302.66 242.474C302.941 242.58 303.209 242.723 303.465 242.905C303.724 243.084 303.937 243.314 304.104 243.595C304.272 243.876 304.356 244.222 304.356 244.631C304.356 245.102 304.232 245.528 303.985 245.909C303.741 246.29 303.383 246.592 302.911 246.817C302.442 247.041 301.873 247.153 301.202 247.153C300.577 247.153 300.036 247.053 299.579 246.851C299.124 246.649 298.766 246.368 298.505 246.007C298.246 245.646 298.1 245.227 298.066 244.75H299.157C299.185 245.08 299.296 245.352 299.489 245.568C299.685 245.781 299.932 245.94 300.231 246.045C300.532 246.148 300.856 246.199 301.202 246.199C301.606 246.199 301.968 246.134 302.289 246.003C302.61 245.869 302.864 245.685 303.052 245.449C303.239 245.21 303.333 244.932 303.333 244.614C303.333 244.324 303.252 244.088 303.09 243.906C302.928 243.724 302.715 243.577 302.451 243.463C302.187 243.349 301.901 243.25 301.594 243.165L300.52 242.858C299.839 242.662 299.299 242.382 298.901 242.018C298.503 241.655 298.304 241.179 298.304 240.591C298.304 240.102 298.437 239.676 298.701 239.312C298.968 238.946 299.326 238.662 299.775 238.46C300.226 238.256 300.731 238.153 301.287 238.153C301.85 238.153 302.35 238.254 302.787 238.456C303.225 238.655 303.572 238.928 303.827 239.274C304.086 239.621 304.222 240.014 304.236 240.455H303.214ZM308.701 247.136C308.07 247.136 307.526 246.997 307.069 246.719C306.615 246.438 306.264 246.045 306.016 245.543C305.772 245.037 305.65 244.449 305.65 243.778C305.65 243.108 305.772 242.517 306.016 242.006C306.264 241.491 306.607 241.091 307.048 240.804C307.491 240.514 308.008 240.369 308.599 240.369C308.94 240.369 309.276 240.426 309.609 240.54C309.941 240.653 310.244 240.838 310.516 241.094C310.789 241.347 311.007 241.682 311.168 242.099C311.33 242.517 311.411 243.031 311.411 243.642V244.068H306.366V243.199H310.389C310.389 242.83 310.315 242.5 310.167 242.21C310.022 241.92 309.815 241.692 309.545 241.524C309.278 241.357 308.963 241.273 308.599 241.273C308.198 241.273 307.852 241.372 307.559 241.571C307.269 241.767 307.046 242.023 306.89 242.338C306.734 242.653 306.656 242.991 306.656 243.352V243.932C306.656 244.426 306.741 244.845 306.911 245.189C307.085 245.53 307.325 245.79 307.632 245.969C307.938 246.145 308.295 246.233 308.701 246.233C308.965 246.233 309.204 246.196 309.417 246.122C309.633 246.045 309.819 245.932 309.975 245.781C310.132 245.628 310.252 245.437 310.338 245.21L311.309 245.483C311.207 245.812 311.035 246.102 310.793 246.352C310.552 246.599 310.254 246.793 309.899 246.932C309.543 247.068 309.144 247.136 308.701 247.136ZM312.941 249.455V240.455H313.913V241.494H314.032C314.106 241.381 314.208 241.236 314.339 241.06C314.472 240.881 314.663 240.722 314.91 240.582C315.16 240.44 315.498 240.369 315.924 240.369C316.475 240.369 316.961 240.507 317.382 240.783C317.802 241.058 318.13 241.449 318.366 241.955C318.602 242.46 318.72 243.057 318.72 243.744C318.72 244.438 318.602 245.038 318.366 245.547C318.13 246.053 317.803 246.445 317.386 246.723C316.968 246.999 316.487 247.136 315.941 247.136C315.521 247.136 315.184 247.067 314.931 246.928C314.678 246.786 314.484 246.625 314.347 246.446C314.211 246.264 314.106 246.114 314.032 245.994H313.947V249.455H312.941ZM313.93 243.727C313.93 244.222 314.002 244.658 314.147 245.036C314.292 245.411 314.504 245.705 314.782 245.918C315.061 246.128 315.401 246.233 315.805 246.233C316.225 246.233 316.576 246.122 316.857 245.901C317.141 245.676 317.355 245.375 317.497 244.997C317.641 244.616 317.714 244.193 317.714 243.727C317.714 243.267 317.643 242.852 317.501 242.483C317.362 242.111 317.15 241.817 316.866 241.601C316.585 241.382 316.231 241.273 315.805 241.273C315.396 241.273 315.052 241.376 314.774 241.584C314.495 241.788 314.285 242.075 314.143 242.445C314.001 242.811 313.93 243.239 313.93 243.727Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M365.003 238.273V247H363.981L359.225 240.148H359.14V247H358.083V238.273H359.106L363.878 245.142H363.964V238.273H365.003ZM369.641 247.136C369.05 247.136 368.531 246.996 368.085 246.714C367.642 246.433 367.296 246.04 367.046 245.534C366.798 245.028 366.675 244.437 366.675 243.761C366.675 243.08 366.798 242.484 367.046 241.976C367.296 241.467 367.642 241.072 368.085 240.791C368.531 240.51 369.05 240.369 369.641 240.369C370.232 240.369 370.749 240.51 371.192 240.791C371.638 241.072 371.985 241.467 372.232 241.976C372.482 242.484 372.607 243.08 372.607 243.761C372.607 244.437 372.482 245.028 372.232 245.534C371.985 246.04 371.638 246.433 371.192 246.714C370.749 246.996 370.232 247.136 369.641 247.136ZM369.641 246.233C370.09 246.233 370.459 246.118 370.749 245.888C371.039 245.658 371.253 245.355 371.392 244.98C371.531 244.605 371.601 244.199 371.601 243.761C371.601 243.324 371.531 242.916 371.392 242.538C371.253 242.161 371.039 241.855 370.749 241.622C370.459 241.389 370.09 241.273 369.641 241.273C369.192 241.273 368.823 241.389 368.533 241.622C368.243 241.855 368.029 242.161 367.889 242.538C367.75 242.916 367.681 243.324 367.681 243.761C367.681 244.199 367.75 244.605 367.889 244.98C368.029 245.355 368.243 245.658 368.533 245.888C368.823 246.118 369.192 246.233 369.641 246.233ZM379.26 240.455L376.839 247H375.817L373.396 240.455H374.487L376.294 245.67H376.362L378.169 240.455H379.26Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M421.438 247H418.744V238.273H421.557C422.403 238.273 423.128 238.447 423.73 238.797C424.332 239.143 424.794 239.642 425.115 240.293C425.436 240.94 425.597 241.716 425.597 242.619C425.597 243.528 425.435 244.311 425.111 244.967C424.787 245.621 424.315 246.124 423.696 246.476C423.077 246.825 422.324 247 421.438 247ZM419.801 246.062H421.369C422.091 246.062 422.689 245.923 423.163 245.645C423.638 245.366 423.991 244.97 424.224 244.456C424.457 243.942 424.574 243.33 424.574 242.619C424.574 241.915 424.459 241.308 424.229 240.8C423.999 240.288 423.655 239.896 423.197 239.624C422.74 239.348 422.17 239.21 421.489 239.21H419.801V246.062ZM429.977 247.136C429.347 247.136 428.803 246.997 428.345 246.719C427.891 246.438 427.54 246.045 427.293 245.543C427.048 245.037 426.926 244.449 426.926 243.778C426.926 243.108 427.048 242.517 427.293 242.006C427.54 241.491 427.884 241.091 428.324 240.804C428.767 240.514 429.284 240.369 429.875 240.369C430.216 240.369 430.553 240.426 430.885 240.54C431.217 240.653 431.52 240.838 431.793 241.094C432.065 241.347 432.283 241.682 432.445 242.099C432.607 242.517 432.688 243.031 432.688 243.642V244.068H427.642V243.199H431.665C431.665 242.83 431.591 242.5 431.443 242.21C431.298 241.92 431.091 241.692 430.821 241.524C430.554 241.357 430.239 241.273 429.875 241.273C429.474 241.273 429.128 241.372 428.835 241.571C428.545 241.767 428.322 242.023 428.166 242.338C428.01 242.653 427.932 242.991 427.932 243.352V243.932C427.932 244.426 428.017 244.845 428.188 245.189C428.361 245.53 428.601 245.79 428.908 245.969C429.214 246.145 429.571 246.233 429.977 246.233C430.241 246.233 430.48 246.196 430.693 246.122C430.909 246.045 431.095 245.932 431.251 245.781C431.408 245.628 431.528 245.437 431.614 245.21L432.585 245.483C432.483 245.812 432.311 246.102 432.07 246.352C431.828 246.599 431.53 246.793 431.175 246.932C430.82 247.068 430.42 247.136 429.977 247.136ZM436.876 247.136C436.263 247.136 435.734 246.991 435.291 246.702C434.848 246.412 434.507 246.013 434.268 245.504C434.03 244.996 433.911 244.415 433.911 243.761C433.911 243.097 434.033 242.51 434.277 242.001C434.524 241.49 434.868 241.091 435.308 240.804C435.751 240.514 436.268 240.369 436.859 240.369C437.32 240.369 437.734 240.455 438.104 240.625C438.473 240.795 438.776 241.034 439.011 241.341C439.247 241.648 439.393 242.006 439.45 242.415H438.445C438.368 242.116 438.197 241.852 437.933 241.622C437.672 241.389 437.32 241.273 436.876 241.273C436.484 241.273 436.141 241.375 435.845 241.58C435.553 241.781 435.324 242.067 435.159 242.436C434.997 242.803 434.916 243.233 434.916 243.727C434.916 244.233 434.996 244.673 435.155 245.048C435.317 245.423 435.544 245.714 435.837 245.922C436.132 246.129 436.479 246.233 436.876 246.233C437.138 246.233 437.375 246.188 437.588 246.097C437.801 246.006 437.982 245.875 438.129 245.705C438.277 245.534 438.382 245.33 438.445 245.091H439.45C439.393 245.477 439.253 245.825 439.028 246.135C438.807 246.442 438.513 246.686 438.146 246.868C437.783 247.047 437.359 247.136 436.876 247.136Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <g className="mix-blend-multiply" opacity="0.1">
                    <path
                        d="M64.8839 125.696L56 128.589V225H448V93.4479L439.671 98.2525H430.788L426.623 102.751H421.071C419.59 103.501 416.518 105.001 416.074 105.001C415.629 105.001 412.742 105.901 411.354 106.35L399.416 107.7L392.476 109.5L381.371 107.7L375.541 106.35L367.212 109.5H358.606L351.388 106.35C348.612 105.901 342.948 105.001 342.504 105.001C342.06 105.001 338.432 104.101 336.674 103.651H332.232L321.683 105.001L312.521 106.35L308.357 109.5L295.864 110.849L289.479 112.199L282.261 114.448L275.32 119.847H272.266L263.938 118.497L255.887 114.448L248.946 112.199H244.782L237.564 110.849L227.292 112.199H217.575L207.858 114.448L198.142 117.148L190.924 119.847L183.15 121.197L172.601 119.847L164.272 121.197L155.943 122.546L148.17 121.197L137.62 124.346L128.737 122.546L119.853 124.346H111.246L102.085 125.696H92.6459L83.2068 127.045L74.0453 124.346L64.8839 125.696Z"
                        fill="url(#paint0_linear_1259_334)"
                    />
                </g>
                <path
                    d="M56 128.588L64.8839 125.696L74.0453 124.346L83.2068 127.045L92.6459 125.696H102.085L111.246 124.346H119.853L128.737 122.546L137.62 124.346L148.17 121.197L155.943 122.546L164.272 121.197L172.601 119.847L183.15 121.197L190.924 119.847L198.142 117.148L207.858 114.448L217.575 112.199H227.292L237.564 110.849L244.782 112.199H248.946L255.887 114.448L263.938 118.497L272.266 119.847H275.32L282.261 114.448L289.479 112.199L295.864 110.849L308.357 109.5L312.521 106.35L321.683 105.001L332.232 103.651H336.674C338.432 104.101 342.06 105.001 342.504 105.001C342.948 105.001 348.612 105.901 351.388 106.35L358.606 109.5H367.212L375.541 106.35L381.371 107.7L392.476 109.5L399.416 107.7L411.354 106.35C412.742 105.901 415.629 105.001 416.074 105.001C416.518 105.001 419.59 103.501 421.071 102.751H426.623L430.788 98.2525H439.671L448 93.4479"
                    stroke="currentColor"
                    className="text-utility-brand-600"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M56 163.587L64.8839 161.744L74.0453 160.885L83.2068 162.604L92.6459 161.744H102.085L111.246 160.885H119.853L128.737 159.738L137.62 160.885L148.17 158.879L155.943 159.738L164.272 158.879L172.601 158.019L183.15 158.879L190.924 158.019L198.142 156.3L207.858 154.58L217.575 153.147H227.292L237.564 152.288L244.782 153.147H248.946L255.887 154.58L263.938 157.159L272.266 158.019H275.32L282.261 154.58L289.479 153.147L295.864 152.288L308.357 151.428L312.521 149.422L321.683 148.562L332.232 147.702H336.674C338.432 147.989 342.06 148.562 342.504 148.562C342.948 148.562 348.612 149.135 351.388 149.422L358.606 151.428H367.212L375.541 149.422L381.371 150.282L392.476 151.428L399.416 150.282L411.354 149.422C412.742 149.135 415.629 148.562 416.074 148.562C416.518 148.562 419.59 147.607 421.071 147.129H426.623L430.788 144.264H439.671L448 141.203"
                    stroke="currentColor"
                    className="text-utility-brand-400"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M56 207.88L64.8839 202.985L74.0453 200.701L83.2068 205.269L92.6459 202.985H102.085L111.246 200.701H119.853L128.737 197.655L137.62 200.701L148.17 195.371L155.943 197.655L164.272 195.371L172.601 193.087L183.15 195.371L190.924 193.087L198.142 188.519L207.858 183.951L217.575 180.144H227.292L237.564 177.86L244.782 180.144H248.946L255.887 183.951L263.938 190.803L272.266 193.087H275.32L282.261 183.951L289.479 180.144L295.864 177.86L308.357 175.576L312.521 170.247L321.683 167.963L332.232 165.679H336.674C338.432 166.44 342.06 167.963 342.504 167.963C342.948 167.963 348.612 169.485 351.388 170.247L358.606 175.576H367.212L375.541 170.247L381.371 172.531L392.476 175.576L399.416 172.531L411.354 170.247C412.742 169.485 415.629 167.963 416.074 167.963C416.518 167.963 419.59 165.425 421.071 164.156H426.623L430.788 156.542H439.671L448 148.411"
                    stroke="currentColor"
                    className="text-utility-brand-800"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <g filter="url(#filter1_b_1259_334)">
                <rect x="316" y="120" width="192" height="192" rx="12" fill="white" fillOpacity="0.9" />
                <path
                    d="M412 140C421.98 140 431.863 141.966 441.084 145.785C450.305 149.605 458.683 155.203 465.74 162.26C472.797 169.317 478.395 177.695 482.215 186.916C486.034 196.137 488 206.02 488 216C488 225.98 486.034 235.863 482.215 245.084C478.395 254.305 472.797 262.683 465.74 269.74C458.683 276.797 450.305 282.395 441.084 286.215C431.863 290.034 421.98 292 412 292C402.02 292 392.137 290.034 382.916 286.215C373.695 282.395 365.317 276.797 358.26 269.74C351.203 262.683 345.604 254.305 341.785 245.084C337.966 235.863 336 225.98 336 216C336 206.019 337.966 196.137 341.785 186.916C345.605 177.695 351.203 169.317 358.26 162.26C365.317 155.203 373.695 149.604 382.916 145.785C392.137 141.966 402.02 140 412 140L412 140Z"
                    stroke="currentColor"
                    className="text-utility-brand-300"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M412 140C429.395 140 446.264 145.967 459.79 156.906C473.315 167.844 482.679 183.091 486.318 200.101C489.957 217.111 487.651 234.855 479.784 250.37C471.918 265.885 458.967 278.231 443.094 285.348C427.221 292.465 409.388 293.922 392.571 289.475C375.754 285.027 360.971 274.946 350.691 260.913C340.411 246.881 335.256 229.746 336.087 212.371C336.917 194.996 343.683 178.431 355.255 165.443"
                    stroke="currentColor"
                    className="text-utility-brand-800"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M412 152C420.405 152 428.727 153.655 436.492 156.872C444.257 160.088 451.312 164.802 457.255 170.745C463.198 176.688 467.912 183.743 471.128 191.508C474.345 199.273 476 207.595 476 216C476 224.405 474.345 232.727 471.128 240.492C467.912 248.257 463.198 255.312 457.255 261.255C451.312 267.198 444.257 271.912 436.492 275.128C428.727 278.345 420.405 280 412 280C403.595 280 395.273 278.345 387.508 275.128C379.743 271.912 372.688 267.198 366.745 261.255C360.802 255.312 356.088 248.257 352.872 240.492C349.655 232.727 348 224.405 348 216C348 207.595 349.655 199.273 352.872 191.508C356.088 183.743 360.802 176.688 366.745 170.745C372.688 164.802 379.743 160.088 387.508 156.872C395.273 153.655 403.595 152 412 152L412 152Z"
                    stroke="currentColor"
                    className="text-utility-brand-300"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M412 152C425.072 152 437.831 156.003 448.561 163.471C459.29 170.938 467.475 181.513 472.016 193.771C476.556 206.03 477.234 219.384 473.957 232.04C470.681 244.695 463.608 256.043 453.69 264.559C443.772 273.074 431.484 278.348 418.478 279.671C405.473 280.995 392.375 278.304 380.945 271.96C369.514 265.617 360.301 255.926 354.543 244.19C348.785 232.454 346.759 219.236 348.737 206.314"
                    stroke="currentColor"
                    className="text-utility-brand-600"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M412 164C418.829 164 425.591 165.345 431.9 167.958C438.208 170.572 443.941 174.402 448.77 179.23C453.598 184.059 457.428 189.792 460.042 196.1C462.655 202.409 464 209.171 464 216C464 222.829 462.655 229.591 460.042 235.9C457.428 242.208 453.598 247.941 448.77 252.77C443.941 257.598 438.208 261.428 431.9 264.042C425.591 266.655 418.829 268 412 268C405.171 268 398.409 266.655 392.1 264.042C385.792 261.428 380.059 257.598 375.23 252.77C370.402 247.941 366.571 242.208 363.958 235.9C361.345 229.591 360 222.829 360 216C360 209.171 361.345 202.409 363.958 196.1C366.572 189.792 370.402 184.059 375.23 179.23C380.059 174.402 385.792 170.571 392.1 167.958C398.409 165.345 405.171 164 412 164L412 164Z"
                    stroke="currentColor"
                    className="text-utility-brand-300"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M412 164C421.047 164 429.937 166.36 437.792 170.847C445.647 175.334 452.196 181.793 456.791 189.585C461.387 197.378 463.87 206.234 463.995 215.28C464.12 224.326 461.883 233.248 457.506 241.164C453.128 249.081 446.76 255.719 439.032 260.421C431.304 265.124 422.483 267.73 413.44 267.98C404.397 268.231 395.445 266.117 387.468 261.85C379.491 257.582 372.766 251.307 367.957 243.644"
                    stroke="currentColor"
                    className="text-utility-brand-400"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M377.694 205H376.296L379.437 196.273H380.958L384.099 205H382.701L380.234 197.858H380.166L377.694 205ZM377.928 201.582H382.463V202.69H377.928V201.582ZM387.909 205.132C387.275 205.132 386.73 204.989 386.272 204.702C385.818 204.412 385.468 204.013 385.224 203.504C384.98 202.996 384.857 202.413 384.857 201.757C384.857 201.092 384.982 200.506 385.232 199.997C385.482 199.486 385.835 199.087 386.289 198.8C386.744 198.513 387.279 198.369 387.896 198.369C388.393 198.369 388.836 198.462 389.225 198.646C389.615 198.828 389.928 199.084 390.167 199.413C390.409 199.743 390.552 200.128 390.597 200.568H389.357C389.289 200.261 389.133 199.997 388.889 199.776C388.647 199.554 388.323 199.443 387.917 199.443C387.562 199.443 387.251 199.537 386.984 199.724C386.72 199.909 386.514 200.173 386.366 200.517C386.218 200.858 386.144 201.261 386.144 201.727C386.144 202.205 386.217 202.616 386.362 202.963C386.507 203.31 386.711 203.578 386.975 203.768C387.242 203.959 387.556 204.054 387.917 204.054C388.159 204.054 388.377 204.01 388.573 203.922C388.772 203.831 388.938 203.702 389.072 203.534C389.208 203.366 389.303 203.165 389.357 202.929H390.597C390.552 203.352 390.414 203.73 390.184 204.062C389.954 204.395 389.646 204.656 389.259 204.847C388.876 205.037 388.426 205.132 387.909 205.132ZM395.015 198.455V199.477H391.44V198.455H395.015ZM392.399 196.886H393.673V203.078C393.673 203.325 393.71 203.511 393.784 203.636C393.858 203.759 393.953 203.842 394.069 203.888C394.189 203.93 394.318 203.952 394.457 203.952C394.559 203.952 394.649 203.945 394.726 203.93C394.802 203.916 394.862 203.905 394.905 203.896L395.135 204.949C395.061 204.977 394.956 205.006 394.819 205.034C394.683 205.065 394.513 205.082 394.308 205.085C393.973 205.091 393.66 205.031 393.371 204.906C393.081 204.781 392.846 204.588 392.667 204.327C392.488 204.065 392.399 203.737 392.399 203.342V196.886ZM396.425 205V198.455H397.699V205H396.425ZM397.068 197.445C396.847 197.445 396.656 197.371 396.497 197.223C396.341 197.072 396.263 196.893 396.263 196.686C396.263 196.476 396.341 196.297 396.497 196.149C396.656 195.999 396.847 195.923 397.068 195.923C397.29 195.923 397.479 195.999 397.635 196.149C397.794 196.297 397.874 196.476 397.874 196.686C397.874 196.893 397.794 197.072 397.635 197.223C397.479 197.371 397.29 197.445 397.068 197.445ZM405.013 198.455L402.639 205H401.275L398.898 198.455H400.265L401.923 203.491H401.991L403.645 198.455H405.013ZM408.808 205.132C408.164 205.132 407.608 204.994 407.142 204.719C406.679 204.44 406.321 204.05 406.068 203.547C405.818 203.041 405.693 202.449 405.693 201.77C405.693 201.099 405.818 200.509 406.068 199.997C406.321 199.486 406.673 199.087 407.125 198.8C407.58 198.513 408.111 198.369 408.719 198.369C409.088 198.369 409.446 198.43 409.793 198.553C410.139 198.675 410.45 198.866 410.726 199.128C411.002 199.389 411.219 199.729 411.378 200.146C411.537 200.561 411.617 201.065 411.617 201.659V202.111H406.414V201.156H410.368C410.368 200.821 410.3 200.524 410.164 200.266C410.027 200.004 409.835 199.798 409.588 199.648C409.344 199.497 409.057 199.422 408.727 199.422C408.369 199.422 408.057 199.51 407.79 199.686C407.526 199.859 407.321 200.087 407.176 200.368C407.034 200.646 406.963 200.949 406.963 201.276V202.021C406.963 202.459 407.04 202.831 407.193 203.138C407.35 203.445 407.567 203.679 407.845 203.841C408.124 204 408.449 204.08 408.821 204.08C409.063 204.08 409.283 204.045 409.482 203.977C409.681 203.906 409.852 203.801 409.997 203.662C410.142 203.523 410.253 203.351 410.33 203.146L411.536 203.364C411.439 203.719 411.266 204.03 411.016 204.297C410.769 204.561 410.458 204.767 410.083 204.915C409.71 205.06 409.286 205.132 408.808 205.132ZM420.352 202.286V198.455H421.631V205H420.378V203.866H420.31C420.159 204.216 419.918 204.507 419.585 204.74C419.256 204.97 418.845 205.085 418.354 205.085C417.933 205.085 417.561 204.993 417.237 204.808C416.916 204.621 416.664 204.344 416.479 203.977C416.297 203.611 416.206 203.158 416.206 202.618V198.455H417.48V202.464C417.48 202.911 417.604 203.266 417.851 203.53C418.098 203.794 418.419 203.926 418.814 203.926C419.053 203.926 419.29 203.866 419.526 203.747C419.764 203.628 419.962 203.447 420.118 203.206C420.277 202.964 420.355 202.658 420.352 202.286ZM428.248 200.053L427.093 200.257C427.045 200.109 426.968 199.969 426.863 199.835C426.76 199.702 426.621 199.592 426.445 199.507C426.269 199.422 426.049 199.379 425.785 199.379C425.424 199.379 425.123 199.46 424.881 199.622C424.64 199.781 424.519 199.987 424.519 200.24C424.519 200.459 424.6 200.635 424.762 200.768C424.924 200.902 425.185 201.011 425.546 201.097L426.586 201.335C427.188 201.474 427.637 201.689 427.932 201.979C428.228 202.268 428.376 202.645 428.376 203.108C428.376 203.5 428.262 203.849 428.035 204.156C427.81 204.46 427.496 204.699 427.093 204.872C426.692 205.045 426.228 205.132 425.699 205.132C424.966 205.132 424.368 204.976 423.905 204.663C423.442 204.348 423.158 203.901 423.053 203.321L424.285 203.134C424.361 203.455 424.519 203.697 424.758 203.862C424.996 204.024 425.307 204.105 425.691 204.105C426.108 204.105 426.442 204.018 426.692 203.845C426.942 203.669 427.067 203.455 427.067 203.202C427.067 202.997 426.991 202.825 426.837 202.686C426.687 202.547 426.455 202.442 426.143 202.371L425.035 202.128C424.424 201.989 423.972 201.767 423.68 201.463C423.39 201.159 423.245 200.774 423.245 200.308C423.245 199.922 423.353 199.584 423.569 199.294C423.785 199.004 424.083 198.778 424.464 198.616C424.844 198.452 425.28 198.369 425.772 198.369C426.479 198.369 427.036 198.523 427.442 198.83C427.849 199.134 428.117 199.541 428.248 200.053ZM432.597 205.132C431.953 205.132 431.397 204.994 430.931 204.719C430.468 204.44 430.11 204.05 429.857 203.547C429.607 203.041 429.482 202.449 429.482 201.77C429.482 201.099 429.607 200.509 429.857 199.997C430.11 199.486 430.463 199.087 430.914 198.8C431.369 198.513 431.9 198.369 432.508 198.369C432.877 198.369 433.235 198.43 433.582 198.553C433.928 198.675 434.24 198.866 434.515 199.128C434.791 199.389 435.008 199.729 435.167 200.146C435.326 200.561 435.406 201.065 435.406 201.659V202.111H430.203V201.156H434.157C434.157 200.821 434.089 200.524 433.953 200.266C433.816 200.004 433.624 199.798 433.377 199.648C433.133 199.497 432.846 199.422 432.517 199.422C432.159 199.422 431.846 199.51 431.579 199.686C431.315 199.859 431.11 200.087 430.965 200.368C430.823 200.646 430.752 200.949 430.752 201.276V202.021C430.752 202.459 430.829 202.831 430.982 203.138C431.139 203.445 431.356 203.679 431.634 203.841C431.913 204 432.238 204.08 432.61 204.08C432.852 204.08 433.072 204.045 433.271 203.977C433.47 203.906 433.642 203.801 433.786 203.662C433.931 203.523 434.042 203.351 434.119 203.146L435.325 203.364C435.228 203.719 435.055 204.03 434.805 204.297C434.558 204.561 434.247 204.767 433.872 204.915C433.499 205.06 433.075 205.132 432.597 205.132ZM436.819 205V198.455H438.051V199.494H438.119C438.238 199.142 438.449 198.865 438.75 198.663C439.054 198.459 439.398 198.357 439.781 198.357C439.861 198.357 439.954 198.359 440.062 198.365C440.173 198.371 440.26 198.378 440.322 198.386V199.605C440.271 199.591 440.18 199.575 440.05 199.558C439.919 199.538 439.788 199.528 439.657 199.528C439.356 199.528 439.088 199.592 438.852 199.72C438.619 199.845 438.434 200.02 438.298 200.244C438.162 200.466 438.094 200.719 438.094 201.003V205H436.819ZM446.33 200.053L445.175 200.257C445.127 200.109 445.05 199.969 444.945 199.835C444.843 199.702 444.703 199.592 444.527 199.507C444.351 199.422 444.131 199.379 443.867 199.379C443.506 199.379 443.205 199.46 442.963 199.622C442.722 199.781 442.601 199.987 442.601 200.24C442.601 200.459 442.682 200.635 442.844 200.768C443.006 200.902 443.267 201.011 443.628 201.097L444.668 201.335C445.27 201.474 445.719 201.689 446.014 201.979C446.31 202.268 446.458 202.645 446.458 203.108C446.458 203.5 446.344 203.849 446.117 204.156C445.892 204.46 445.578 204.699 445.175 204.872C444.774 205.045 444.31 205.132 443.781 205.132C443.048 205.132 442.45 204.976 441.987 204.663C441.524 204.348 441.24 203.901 441.135 203.321L442.367 203.134C442.443 203.455 442.601 203.697 442.84 203.862C443.078 204.024 443.389 204.105 443.773 204.105C444.191 204.105 444.524 204.018 444.774 203.845C445.024 203.669 445.149 203.455 445.149 203.202C445.149 202.997 445.073 202.825 444.919 202.686C444.769 202.547 444.537 202.442 444.225 202.371L443.117 202.128C442.506 201.989 442.054 201.767 441.762 201.463C441.472 201.159 441.327 200.774 441.327 200.308C441.327 199.922 441.435 199.584 441.651 199.294C441.867 199.004 442.165 198.778 442.546 198.616C442.926 198.452 443.362 198.369 443.854 198.369C444.561 198.369 445.118 198.523 445.524 198.83C445.931 199.134 446.199 199.541 446.33 200.053Z"
                    fill="currentColor"
                    className="text-tertiary"
                />
                <path
                    d="M392.629 216.455V231H389.994V219.018H389.909L386.507 221.192V218.777L390.122 216.455H392.629ZM398.568 229.011L398.476 229.793C398.409 230.389 398.291 230.995 398.121 231.611C397.955 232.231 397.78 232.802 397.595 233.322C397.41 233.843 397.261 234.253 397.148 234.551H395.415C395.481 234.262 395.571 233.869 395.684 233.372C395.803 232.875 395.916 232.316 396.025 231.696C396.134 231.076 396.208 230.446 396.246 229.807L396.295 229.011H398.568ZM406.23 231.277C405.06 231.277 404.056 230.981 403.218 230.389C402.385 229.793 401.743 228.933 401.294 227.811C400.848 226.684 400.626 225.328 400.626 223.741C400.631 222.155 400.856 220.806 401.301 219.693C401.75 218.576 402.392 217.723 403.225 217.136C404.063 216.549 405.065 216.256 406.23 216.256C407.394 216.256 408.396 216.549 409.234 217.136C410.072 217.723 410.713 218.576 411.159 219.693C411.608 220.811 411.833 222.16 411.833 223.741C411.833 225.332 411.608 226.691 411.159 227.818C410.713 228.94 410.072 229.797 409.234 230.389C408.401 230.981 407.399 231.277 406.23 231.277ZM406.23 229.054C407.139 229.054 407.856 228.607 408.382 227.712C408.912 226.812 409.177 225.489 409.177 223.741C409.177 222.586 409.056 221.616 408.815 220.83C408.573 220.044 408.232 219.452 407.792 219.054C407.352 218.652 406.831 218.45 406.23 218.45C405.325 218.45 404.61 218.9 404.085 219.8C403.559 220.695 403.294 222.009 403.289 223.741C403.285 224.902 403.401 225.877 403.637 226.668C403.879 227.458 404.22 228.055 404.66 228.457C405.1 228.855 405.624 229.054 406.23 229.054ZM419.569 231.277C418.4 231.277 417.396 230.981 416.558 230.389C415.725 229.793 415.083 228.933 414.633 227.811C414.188 226.684 413.966 225.328 413.966 223.741C413.97 222.155 414.195 220.806 414.64 219.693C415.09 218.576 415.732 217.723 416.565 217.136C417.403 216.549 418.405 216.256 419.569 216.256C420.734 216.256 421.736 216.549 422.574 217.136C423.412 217.723 424.053 218.576 424.498 219.693C424.948 220.811 425.173 222.16 425.173 223.741C425.173 225.332 424.948 226.691 424.498 227.818C424.053 228.94 423.412 229.797 422.574 230.389C421.74 230.981 420.739 231.277 419.569 231.277ZM419.569 229.054C420.479 229.054 421.196 228.607 421.721 227.712C422.252 226.812 422.517 225.489 422.517 223.741C422.517 222.586 422.396 221.616 422.155 220.83C421.913 220.044 421.572 219.452 421.132 219.054C420.692 218.652 420.171 218.45 419.569 218.45C418.665 218.45 417.95 218.9 417.425 219.8C416.899 220.695 416.634 222.009 416.629 223.741C416.624 224.902 416.74 225.877 416.977 226.668C417.219 227.458 417.559 228.055 418 228.457C418.44 228.855 418.963 229.054 419.569 229.054ZM432.909 231.277C431.74 231.277 430.736 230.981 429.898 230.389C429.065 229.793 428.423 228.933 427.973 227.811C427.528 226.684 427.306 225.328 427.306 223.741C427.31 222.155 427.535 220.806 427.98 219.693C428.43 218.576 429.072 217.723 429.905 217.136C430.743 216.549 431.744 216.256 432.909 216.256C434.074 216.256 435.075 216.549 435.914 217.136C436.752 217.723 437.393 218.576 437.838 219.693C438.288 220.811 438.513 222.16 438.513 223.741C438.513 225.332 438.288 226.691 437.838 227.818C437.393 228.94 436.752 229.797 435.914 230.389C435.08 230.981 434.079 231.277 432.909 231.277ZM432.909 229.054C433.818 229.054 434.536 228.607 435.061 227.712C435.592 226.812 435.857 225.489 435.857 223.741C435.857 222.586 435.736 221.616 435.494 220.83C435.253 220.044 434.912 219.452 434.472 219.054C434.031 218.652 433.511 218.45 432.909 218.45C432.005 218.45 431.29 218.9 430.764 219.8C430.239 220.695 429.974 222.009 429.969 223.741C429.964 224.902 430.08 225.877 430.317 226.668C430.558 227.458 430.899 228.055 431.34 228.457C431.78 228.855 432.303 229.054 432.909 229.054Z"
                    fill="currentColor"
                    className="text-primary"
                />
            </g>
            <defs>
                <filter id="filter0_d_1259_334" x="0" y="0" width="504" height="332" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="12" operator="erode" in="SourceAlpha" result="effect1_dropShadow_1259_334" />
                    <feOffset dy="24" />
                    <feGaussianBlur stdDeviation="24" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0.0625882 0 0 0 0 0.0926346 0 0 0 0 0.15702 0 0 0 0.18 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1259_334" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1259_334" result="shape" />
                </filter>
                <filter id="filter1_b_1259_334" x="300" y="104" width="224" height="224" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feGaussianBlur in="BackgroundImageFix" stdDeviation="8" />
                    <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_1259_334" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_1259_334" result="shape" />
                </filter>
                <linearGradient id="paint0_linear_1259_334" x1="252" y1="93.4479" x2="252" y2="219.143" gradientUnits="userSpaceOnUse">
                    <stop stopColor="currentColor" className="text-utility-brand-600" />
                    <stop offset="1" stopColor="currentColor" className="text-utility-brand-600" stopOpacity="0" />
                </linearGradient>
            </defs>
        </svg>
    );
};

export const StatsCardMockupCarousel = ({ className, ...svgProps }: SVGProps<SVGSVGElement>) => {
    return (
        <div className={cx("relative", className)}>
            <svg width="464" height="304" viewBox="0 0 464 304" fill="none" {...svgProps}>
                <rect width="464" height="304" rx="40" className="fill-alpha-white/10" />
                <rect width="464" height="304" rx="40" fill="url(#pattern0_17046_12129)" />
                <rect x="0.5" y="0.5" width="463" height="303" rx="39.5" className="stroke-alpha-white/20" />
                <path
                    d="M24 40C24 31.1634 31.1634 24 40 24H424C432.837 24 440 31.1634 440 40V264C440 272.837 432.837 280 424 280H40C31.1635 280 24 272.837 24 264V40Z"
                    className="fill-bg-primary"
                />
                <line x1="44.5" y1="54.5" x2="419.5" y2="54.5" className="stroke-border-tertiary" strokeLinecap="round" />
                <line x1="44.5" y1="92.2" x2="419.5" y2="92.2" className="stroke-border-tertiary" strokeLinecap="round" />
                <line x1="44.5" y1="127.4" x2="419.5" y2="127.4" className="stroke-border-tertiary" strokeLinecap="round" />
                <line x1="44.5" y1="162.6" x2="419.5" y2="162.6" className="stroke-border-tertiary" strokeLinecap="round" />
                <line x1="44.5" y1="197.8" x2="419.5" y2="197.8" className="stroke-border-tertiary" strokeLinecap="round" />
                <line x1="44.5" y1="233" x2="419.5" y2="233" className="stroke-border-tertiary" strokeLinecap="round" />
                <path
                    d="M57.1009 246.273H58.1577V252.511C58.1577 253.068 58.0554 253.541 57.8509 253.93C57.6463 254.32 57.358 254.615 56.9858 254.817C56.6136 255.018 56.1747 255.119 55.669 255.119C55.1918 255.119 54.767 255.033 54.3949 254.859C54.0227 254.683 53.7301 254.433 53.517 254.109C53.304 253.786 53.1974 253.401 53.1974 252.955H54.2372C54.2372 253.202 54.2983 253.418 54.4205 253.602C54.5455 253.784 54.7159 253.926 54.9318 254.028C55.1477 254.131 55.3935 254.182 55.669 254.182C55.973 254.182 56.2315 254.118 56.4446 253.99C56.6577 253.862 56.8196 253.675 56.9304 253.428C57.044 253.178 57.1009 252.872 57.1009 252.511V246.273ZM62.0653 255.153C61.6506 255.153 61.2741 255.075 60.9361 254.919C60.598 254.76 60.3295 254.531 60.1307 254.233C59.9318 253.932 59.8324 253.568 59.8324 253.142C59.8324 252.767 59.9063 252.463 60.054 252.23C60.2017 251.994 60.3991 251.81 60.6463 251.676C60.8935 251.543 61.1662 251.443 61.4645 251.378C61.7656 251.31 62.0682 251.256 62.3722 251.216C62.7699 251.165 63.0923 251.126 63.3395 251.101C63.5895 251.072 63.7713 251.026 63.8849 250.96C64.0014 250.895 64.0597 250.781 64.0597 250.619V250.585C64.0597 250.165 63.9446 249.838 63.7145 249.605C63.4872 249.372 63.142 249.256 62.679 249.256C62.1989 249.256 61.8224 249.361 61.5497 249.571C61.277 249.781 61.0852 250.006 60.9744 250.244L60.0199 249.903C60.1903 249.506 60.4176 249.196 60.7017 248.974C60.9886 248.75 61.3011 248.594 61.6392 248.506C61.9801 248.415 62.3153 248.369 62.6449 248.369C62.8551 248.369 63.0966 248.395 63.3693 248.446C63.6449 248.494 63.9105 248.595 64.1662 248.749C64.4247 248.902 64.6392 249.134 64.8097 249.443C64.9801 249.753 65.0653 250.168 65.0653 250.688V255H64.0597V254.114H64.0085C63.9403 254.256 63.8267 254.408 63.6676 254.57C63.5085 254.732 63.2969 254.869 63.0327 254.983C62.7685 255.097 62.446 255.153 62.0653 255.153ZM62.2188 254.25C62.6165 254.25 62.9517 254.172 63.2244 254.016C63.5 253.859 63.7074 253.658 63.8466 253.411C63.9886 253.163 64.0597 252.903 64.0597 252.631V251.71C64.017 251.761 63.9233 251.808 63.7784 251.851C63.6364 251.891 63.4716 251.926 63.2841 251.957C63.0994 251.986 62.919 252.011 62.7429 252.034C62.5696 252.054 62.429 252.071 62.321 252.085C62.0597 252.119 61.8153 252.175 61.5881 252.251C61.3636 252.325 61.1818 252.437 61.0426 252.588C60.9063 252.736 60.8381 252.937 60.8381 253.193C60.8381 253.543 60.9673 253.807 61.2259 253.986C61.4872 254.162 61.8182 254.25 62.2188 254.25ZM67.9066 251.062V255H66.9009V248.455H67.8725V249.477H67.9577C68.1112 249.145 68.3441 248.878 68.6566 248.676C68.9691 248.472 69.3725 248.369 69.8668 248.369C70.31 248.369 70.6978 248.46 71.0302 248.642C71.3626 248.821 71.6211 249.094 71.8058 249.46C71.9904 249.824 72.0827 250.284 72.0827 250.841V255H71.0771V250.909C71.0771 250.395 70.9435 249.994 70.6765 249.707C70.4094 249.418 70.043 249.273 69.5771 249.273C69.256 249.273 68.9691 249.342 68.7163 249.482C68.4663 249.621 68.2688 249.824 68.1239 250.091C67.979 250.358 67.9066 250.682 67.9066 251.062Z"
                    className="fill-current text-tertiary"
                />
                <path
                    d="M108.82 246.273H110.082L113.048 253.517H113.15L116.116 246.273H117.377V255H116.389V248.369H116.303L113.576 255H112.622L109.894 248.369H109.809V255H108.82V246.273ZM121.286 255.153C120.871 255.153 120.495 255.075 120.157 254.919C119.819 254.76 119.55 254.531 119.351 254.233C119.153 253.932 119.053 253.568 119.053 253.142C119.053 252.767 119.127 252.463 119.275 252.23C119.422 251.994 119.62 251.81 119.867 251.676C120.114 251.543 120.387 251.443 120.685 251.378C120.986 251.31 121.289 251.256 121.593 251.216C121.991 251.165 122.313 251.126 122.56 251.101C122.81 251.072 122.992 251.026 123.106 250.96C123.222 250.895 123.28 250.781 123.28 250.619V250.585C123.28 250.165 123.165 249.838 122.935 249.605C122.708 249.372 122.363 249.256 121.9 249.256C121.42 249.256 121.043 249.361 120.77 249.571C120.498 249.781 120.306 250.006 120.195 250.244L119.241 249.903C119.411 249.506 119.638 249.196 119.922 248.974C120.209 248.75 120.522 248.594 120.86 248.506C121.201 248.415 121.536 248.369 121.866 248.369C122.076 248.369 122.317 248.395 122.59 248.446C122.866 248.494 123.131 248.595 123.387 248.749C123.645 248.902 123.86 249.134 124.03 249.443C124.201 249.753 124.286 250.168 124.286 250.688V255H123.28V254.114H123.229C123.161 254.256 123.047 254.408 122.888 254.57C122.729 254.732 122.518 254.869 122.253 254.983C121.989 255.097 121.667 255.153 121.286 255.153ZM121.439 254.25C121.837 254.25 122.172 254.172 122.445 254.016C122.721 253.859 122.928 253.658 123.067 253.411C123.209 253.163 123.28 252.903 123.28 252.631V251.71C123.238 251.761 123.144 251.808 122.999 251.851C122.857 251.891 122.692 251.926 122.505 251.957C122.32 251.986 122.14 252.011 121.964 252.034C121.79 252.054 121.65 252.071 121.542 252.085C121.28 252.119 121.036 252.175 120.809 252.251C120.584 252.325 120.403 252.437 120.263 252.588C120.127 252.736 120.059 252.937 120.059 253.193C120.059 253.543 120.188 253.807 120.447 253.986C120.708 254.162 121.039 254.25 121.439 254.25ZM126.122 255V248.455H127.093V249.443H127.161C127.281 249.119 127.497 248.857 127.809 248.655C128.122 248.453 128.474 248.352 128.866 248.352C128.94 248.352 129.032 248.354 129.143 248.357C129.254 248.359 129.338 248.364 129.394 248.369V249.392C129.36 249.384 129.282 249.371 129.16 249.354C129.041 249.334 128.914 249.324 128.781 249.324C128.463 249.324 128.178 249.391 127.928 249.524C127.681 249.655 127.485 249.837 127.34 250.07C127.198 250.3 127.127 250.562 127.127 250.858V255H126.122Z"
                    className="fill-current text-tertiary"
                />
                <path
                    d="M165.508 246.273H166.769L169.735 253.517H169.838L172.803 246.273H174.065V255H173.076V248.369H172.991L170.264 255H169.309L166.582 248.369H166.497V255H165.508V246.273ZM177.974 255.153C177.559 255.153 177.182 255.075 176.844 254.919C176.506 254.76 176.238 254.531 176.039 254.233C175.84 253.932 175.741 253.568 175.741 253.142C175.741 252.767 175.814 252.463 175.962 252.23C176.11 251.994 176.307 251.81 176.555 251.676C176.802 251.543 177.074 251.443 177.373 251.378C177.674 251.31 177.976 251.256 178.28 251.216C178.678 251.165 179.001 251.126 179.248 251.101C179.498 251.072 179.68 251.026 179.793 250.96C179.91 250.895 179.968 250.781 179.968 250.619V250.585C179.968 250.165 179.853 249.838 179.623 249.605C179.395 249.372 179.05 249.256 178.587 249.256C178.107 249.256 177.731 249.361 177.458 249.571C177.185 249.781 176.993 250.006 176.883 250.244L175.928 249.903C176.099 249.506 176.326 249.196 176.61 248.974C176.897 248.75 177.209 248.594 177.547 248.506C177.888 248.415 178.224 248.369 178.553 248.369C178.763 248.369 179.005 248.395 179.278 248.446C179.553 248.494 179.819 248.595 180.074 248.749C180.333 248.902 180.547 249.134 180.718 249.443C180.888 249.753 180.974 250.168 180.974 250.688V255H179.968V254.114H179.917C179.849 254.256 179.735 254.408 179.576 254.57C179.417 254.732 179.205 254.869 178.941 254.983C178.677 255.097 178.354 255.153 177.974 255.153ZM178.127 254.25C178.525 254.25 178.86 254.172 179.133 254.016C179.408 253.859 179.616 253.658 179.755 253.411C179.897 253.163 179.968 252.903 179.968 252.631V251.71C179.925 251.761 179.831 251.808 179.687 251.851C179.545 251.891 179.38 251.926 179.192 251.957C179.008 251.986 178.827 252.011 178.651 252.034C178.478 252.054 178.337 252.071 178.229 252.085C177.968 252.119 177.724 252.175 177.496 252.251C177.272 252.325 177.09 252.437 176.951 252.588C176.814 252.736 176.746 252.937 176.746 253.193C176.746 253.543 176.876 253.807 177.134 253.986C177.395 254.162 177.726 254.25 178.127 254.25ZM183.222 257.455C183.052 257.455 182.9 257.44 182.767 257.412C182.633 257.386 182.541 257.361 182.49 257.335L182.745 256.449C182.99 256.511 183.205 256.534 183.393 256.517C183.58 256.5 183.747 256.416 183.892 256.266C184.039 256.118 184.174 255.878 184.296 255.545L184.484 255.034L182.063 248.455H183.154L184.961 253.67H185.029L186.836 248.455H187.927L185.149 255.955C185.024 256.293 184.869 256.572 184.684 256.794C184.499 257.018 184.285 257.185 184.041 257.293C183.799 257.401 183.526 257.455 183.222 257.455Z"
                    className="fill-current text-tertiary"
                />
                <path
                    d="M228.062 246.273H229.119V252.511C229.119 253.068 229.016 253.541 228.812 253.93C228.607 254.32 228.319 254.615 227.947 254.817C227.575 255.018 227.136 255.119 226.63 255.119C226.153 255.119 225.728 255.033 225.356 254.859C224.984 254.683 224.691 254.433 224.478 254.109C224.265 253.786 224.158 253.401 224.158 252.955H225.198C225.198 253.202 225.259 253.418 225.381 253.602C225.506 253.784 225.677 253.926 225.893 254.028C226.109 254.131 226.354 254.182 226.63 254.182C226.934 254.182 227.192 254.118 227.406 253.99C227.619 253.862 227.781 253.675 227.891 253.428C228.005 253.178 228.062 252.872 228.062 252.511V246.273ZM235.225 252.324V248.455H236.231V255H235.225V253.892H235.157C235.004 254.224 234.765 254.507 234.441 254.74C234.117 254.97 233.708 255.085 233.214 255.085C232.805 255.085 232.441 254.996 232.123 254.817C231.805 254.635 231.555 254.362 231.373 253.999C231.191 253.632 231.1 253.17 231.1 252.614V248.455H232.106V252.545C232.106 253.023 232.239 253.403 232.506 253.688C232.776 253.972 233.12 254.114 233.538 254.114C233.788 254.114 234.042 254.05 234.3 253.922C234.562 253.794 234.781 253.598 234.957 253.334C235.136 253.07 235.225 252.733 235.225 252.324ZM239.078 246.273V255H238.073V246.273H239.078Z"
                    className="fill-current text-tertiary"
                />
                <path
                    d="M280.546 248.455C280.495 248.023 280.288 247.688 279.924 247.449C279.561 247.21 279.115 247.091 278.586 247.091C278.2 247.091 277.862 247.153 277.572 247.278C277.285 247.403 277.061 247.575 276.899 247.794C276.74 248.013 276.66 248.261 276.66 248.54C276.66 248.773 276.715 248.973 276.826 249.141C276.94 249.305 277.085 249.443 277.261 249.554C277.437 249.662 277.622 249.751 277.815 249.822C278.008 249.891 278.186 249.946 278.347 249.989L279.234 250.227C279.461 250.287 279.714 250.369 279.992 250.474C280.274 250.58 280.542 250.723 280.798 250.905C281.056 251.084 281.269 251.314 281.437 251.595C281.605 251.876 281.688 252.222 281.688 252.631C281.688 253.102 281.565 253.528 281.318 253.909C281.073 254.29 280.715 254.592 280.244 254.817C279.775 255.041 279.205 255.153 278.535 255.153C277.91 255.153 277.369 255.053 276.911 254.851C276.457 254.649 276.099 254.368 275.838 254.007C275.579 253.646 275.433 253.227 275.399 252.75H276.49C276.518 253.08 276.629 253.352 276.822 253.568C277.018 253.781 277.265 253.94 277.563 254.045C277.865 254.148 278.188 254.199 278.535 254.199C278.938 254.199 279.301 254.134 279.622 254.003C279.943 253.869 280.197 253.685 280.384 253.449C280.572 253.21 280.666 252.932 280.666 252.614C280.666 252.324 280.585 252.088 280.423 251.906C280.261 251.724 280.048 251.577 279.784 251.463C279.519 251.349 279.234 251.25 278.927 251.165L277.853 250.858C277.171 250.662 276.632 250.382 276.234 250.018C275.836 249.655 275.637 249.179 275.637 248.591C275.637 248.102 275.769 247.676 276.034 247.312C276.301 246.946 276.659 246.662 277.107 246.46C277.559 246.256 278.063 246.153 278.62 246.153C279.183 246.153 279.683 246.254 280.12 246.456C280.558 246.655 280.904 246.928 281.16 247.274C281.419 247.621 281.555 248.014 281.569 248.455H280.546ZM286.034 255.136C285.403 255.136 284.859 254.997 284.402 254.719C283.947 254.438 283.596 254.045 283.349 253.543C283.105 253.037 282.983 252.449 282.983 251.778C282.983 251.108 283.105 250.517 283.349 250.006C283.596 249.491 283.94 249.091 284.381 248.804C284.824 248.514 285.341 248.369 285.932 248.369C286.273 248.369 286.609 248.426 286.942 248.54C287.274 248.653 287.577 248.838 287.849 249.094C288.122 249.347 288.339 249.682 288.501 250.099C288.663 250.517 288.744 251.031 288.744 251.642V252.068H283.699V251.199H287.721C287.721 250.83 287.648 250.5 287.5 250.21C287.355 249.92 287.148 249.692 286.878 249.524C286.611 249.357 286.295 249.273 285.932 249.273C285.531 249.273 285.184 249.372 284.892 249.571C284.602 249.767 284.379 250.023 284.223 250.338C284.067 250.653 283.988 250.991 283.988 251.352V251.932C283.988 252.426 284.074 252.845 284.244 253.189C284.417 253.53 284.657 253.79 284.964 253.969C285.271 254.145 285.628 254.233 286.034 254.233C286.298 254.233 286.537 254.196 286.75 254.122C286.966 254.045 287.152 253.932 287.308 253.781C287.464 253.628 287.585 253.437 287.67 253.21L288.642 253.483C288.54 253.812 288.368 254.102 288.126 254.352C287.885 254.599 287.586 254.793 287.231 254.932C286.876 255.068 286.477 255.136 286.034 255.136ZM290.274 257.455V248.455H291.246V249.494H291.365C291.439 249.381 291.541 249.236 291.672 249.06C291.805 248.881 291.996 248.722 292.243 248.582C292.493 248.44 292.831 248.369 293.257 248.369C293.808 248.369 294.294 248.507 294.714 248.783C295.135 249.058 295.463 249.449 295.699 249.955C295.934 250.46 296.052 251.057 296.052 251.744C296.052 252.438 295.934 253.038 295.699 253.547C295.463 254.053 295.136 254.445 294.719 254.723C294.301 254.999 293.819 255.136 293.274 255.136C292.854 255.136 292.517 255.067 292.264 254.928C292.011 254.786 291.817 254.625 291.68 254.446C291.544 254.264 291.439 254.114 291.365 253.994H291.28V257.455H290.274ZM291.263 251.727C291.263 252.222 291.335 252.658 291.48 253.036C291.625 253.411 291.836 253.705 292.115 253.918C292.393 254.128 292.734 254.233 293.138 254.233C293.558 254.233 293.909 254.122 294.19 253.901C294.474 253.676 294.687 253.375 294.829 252.997C294.974 252.616 295.047 252.193 295.047 251.727C295.047 251.267 294.976 250.852 294.834 250.483C294.694 250.111 294.483 249.817 294.199 249.601C293.917 249.382 293.564 249.273 293.138 249.273C292.729 249.273 292.385 249.376 292.106 249.584C291.828 249.788 291.618 250.075 291.476 250.445C291.334 250.811 291.263 251.239 291.263 251.727Z"
                    className="fill-current text-tertiary"
                />
                <path
                    d="M339.671 246.273V255H338.648L333.892 248.148H333.807V255H332.75V246.273H333.773L338.546 253.142H338.631V246.273H339.671ZM344.308 255.136C343.717 255.136 343.199 254.996 342.753 254.714C342.309 254.433 341.963 254.04 341.713 253.534C341.466 253.028 341.342 252.437 341.342 251.761C341.342 251.08 341.466 250.484 341.713 249.976C341.963 249.467 342.309 249.072 342.753 248.791C343.199 248.51 343.717 248.369 344.308 248.369C344.899 248.369 345.416 248.51 345.859 248.791C346.305 249.072 346.652 249.467 346.899 249.976C347.149 250.484 347.274 251.08 347.274 251.761C347.274 252.437 347.149 253.028 346.899 253.534C346.652 254.04 346.305 254.433 345.859 254.714C345.416 254.996 344.899 255.136 344.308 255.136ZM344.308 254.233C344.757 254.233 345.126 254.118 345.416 253.888C345.706 253.658 345.92 253.355 346.059 252.98C346.199 252.605 346.268 252.199 346.268 251.761C346.268 251.324 346.199 250.916 346.059 250.538C345.92 250.161 345.706 249.855 345.416 249.622C345.126 249.389 344.757 249.273 344.308 249.273C343.859 249.273 343.49 249.389 343.2 249.622C342.91 249.855 342.696 250.161 342.557 250.538C342.417 250.916 342.348 251.324 342.348 251.761C342.348 252.199 342.417 252.605 342.557 252.98C342.696 253.355 342.91 253.658 343.2 253.888C343.49 254.118 343.859 254.233 344.308 254.233ZM353.927 248.455L351.507 255H350.484L348.063 248.455H349.154L350.961 253.67H351.029L352.836 248.455H353.927Z"
                    className="fill-current text-tertiary"
                />
                <path
                    d="M393.438 255H390.744V246.273H393.557C394.403 246.273 395.128 246.447 395.73 246.797C396.332 247.143 396.794 247.642 397.115 248.293C397.436 248.94 397.597 249.716 397.597 250.619C397.597 251.528 397.435 252.311 397.111 252.967C396.787 253.621 396.315 254.124 395.696 254.476C395.077 254.825 394.324 255 393.438 255ZM391.801 254.062H393.369C394.091 254.062 394.689 253.923 395.163 253.645C395.638 253.366 395.991 252.97 396.224 252.456C396.457 251.942 396.574 251.33 396.574 250.619C396.574 249.915 396.459 249.308 396.229 248.8C395.999 248.288 395.655 247.896 395.197 247.624C394.74 247.348 394.17 247.21 393.489 247.21H391.801V254.062ZM401.977 255.136C401.347 255.136 400.803 254.997 400.345 254.719C399.891 254.438 399.54 254.045 399.293 253.543C399.048 253.037 398.926 252.449 398.926 251.778C398.926 251.108 399.048 250.517 399.293 250.006C399.54 249.491 399.884 249.091 400.324 248.804C400.767 248.514 401.284 248.369 401.875 248.369C402.216 248.369 402.553 248.426 402.885 248.54C403.217 248.653 403.52 248.838 403.793 249.094C404.065 249.347 404.283 249.682 404.445 250.099C404.607 250.517 404.688 251.031 404.688 251.642V252.068H399.642V251.199H403.665C403.665 250.83 403.591 250.5 403.443 250.21C403.298 249.92 403.091 249.692 402.821 249.524C402.554 249.357 402.239 249.273 401.875 249.273C401.474 249.273 401.128 249.372 400.835 249.571C400.545 249.767 400.322 250.023 400.166 250.338C400.01 250.653 399.932 250.991 399.932 251.352V251.932C399.932 252.426 400.017 252.845 400.188 253.189C400.361 253.53 400.601 253.79 400.908 253.969C401.214 254.145 401.571 254.233 401.977 254.233C402.241 254.233 402.48 254.196 402.693 254.122C402.909 254.045 403.095 253.932 403.251 253.781C403.408 253.628 403.528 253.437 403.614 253.21L404.585 253.483C404.483 253.812 404.311 254.102 404.07 254.352C403.828 254.599 403.53 254.793 403.175 254.932C402.82 255.068 402.42 255.136 401.977 255.136ZM408.876 255.136C408.263 255.136 407.734 254.991 407.291 254.702C406.848 254.412 406.507 254.013 406.268 253.504C406.03 252.996 405.911 252.415 405.911 251.761C405.911 251.097 406.033 250.51 406.277 250.001C406.524 249.49 406.868 249.091 407.308 248.804C407.751 248.514 408.268 248.369 408.859 248.369C409.32 248.369 409.734 248.455 410.104 248.625C410.473 248.795 410.776 249.034 411.011 249.341C411.247 249.648 411.393 250.006 411.45 250.415H410.445C410.368 250.116 410.197 249.852 409.933 249.622C409.672 249.389 409.32 249.273 408.876 249.273C408.484 249.273 408.141 249.375 407.845 249.58C407.553 249.781 407.324 250.067 407.159 250.436C406.997 250.803 406.916 251.233 406.916 251.727C406.916 252.233 406.996 252.673 407.155 253.048C407.317 253.423 407.544 253.714 407.837 253.922C408.132 254.129 408.479 254.233 408.876 254.233C409.138 254.233 409.375 254.188 409.588 254.097C409.801 254.006 409.982 253.875 410.129 253.705C410.277 253.534 410.382 253.33 410.445 253.091H411.45C411.393 253.477 411.253 253.825 411.028 254.135C410.807 254.442 410.513 254.686 410.146 254.868C409.783 255.047 409.359 255.136 408.876 255.136Z"
                    className="fill-current text-tertiary"
                />
                <mask id="mask0_17046_12129" style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="44" y="90" width="376" height="143">
                    <rect width="376" height="143" transform="translate(44 90)" fill="url(#paint0_linear_17046_12129)" />
                </mask>
                {/* <g mask="url(#mask0_17046_12129)">
                    <path
                        opacity="0.1"
                        d="M52.5212 124.511L44 127.672V233H420V89.2812L412.011 94.5303H403.49L399.496 99.4452H394.17C392.75 100.264 389.803 101.903 389.377 101.903C388.951 101.903 386.181 102.886 384.85 103.377L373.399 104.852L366.742 106.818L356.091 104.852L350.499 103.377L342.51 106.818H334.255L327.331 103.377C324.669 102.886 319.236 101.903 318.81 101.903C318.384 101.903 314.905 100.92 313.218 100.428H308.958L298.839 101.903L290.051 103.377L286.057 106.818L274.074 108.292L267.949 109.767L261.025 112.224L254.368 118.122H251.439L243.45 116.648L235.728 112.224L229.071 109.767H225.076L218.153 108.292L208.3 109.767H198.98L189.66 112.224L180.34 115.173L173.416 118.122L165.96 119.596L155.841 118.122L147.853 119.596L139.864 121.071L132.408 119.596L122.289 123.037L113.768 121.071L105.246 123.037H96.9915L88.204 124.511H79.1501L70.0963 125.986L61.3088 123.037L52.5212 124.511Z"
                        className="fill-utility-brand-600"
                    />
                </g> */}
                <path
                    d="M44 127.672L52.5212 124.511L61.3088 123.037L70.0963 125.986L79.1501 124.511H88.204L96.9915 123.037H105.246L113.768 121.071L122.289 123.037L132.408 119.596L139.864 121.071L147.853 119.596L155.841 118.122L165.96 119.596L173.416 118.122L180.34 115.173L189.66 112.224L198.98 109.767H208.3L218.153 108.292L225.076 109.767H229.071L235.728 112.224L243.45 116.648L251.439 118.122H254.368L261.026 112.224L267.949 109.767L274.074 108.292L286.057 106.818L290.051 103.377L298.839 101.903L308.958 100.428H313.218C314.905 100.92 318.384 101.903 318.81 101.903C319.236 101.903 324.669 102.886 327.331 103.377L334.255 106.818H342.51L350.499 103.377L356.091 104.852L366.742 106.818L373.399 104.852L384.85 103.377C386.181 102.886 388.951 101.903 389.377 101.903C389.803 101.903 392.75 100.264 394.17 99.4452H399.496L403.49 94.5303H412.011L420 89.2812"
                    className="stroke-utility-brand-600"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M44 165.907L52.5212 163.894L61.3088 162.955L70.0963 164.833L79.1501 163.894H88.204L96.9915 162.955H105.246L113.768 161.703L122.289 162.955L132.408 160.764L139.864 161.703L147.853 160.764L155.841 159.824L165.96 160.764L173.416 159.824L180.34 157.946L189.66 156.067L198.98 154.502H208.3L218.153 153.563L225.076 154.502H229.071L235.728 156.067L243.45 158.885L251.439 159.824H254.368L261.025 156.067L267.949 154.502L274.074 153.563L286.057 152.624L290.051 150.432L298.839 149.493L308.958 148.554H313.218C314.905 148.867 318.384 149.493 318.81 149.493C319.236 149.493 324.669 150.119 327.331 150.432L334.255 152.624H342.51L350.499 150.432L356.091 151.371L366.742 152.624L373.399 151.371L384.85 150.432C386.181 150.119 388.951 149.493 389.377 149.493C389.803 149.493 392.75 148.449 394.17 147.927H399.496L403.49 144.797H412.011L420 141.453"
                    className="stroke-utility-brand-400"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M44 214.297L52.5212 208.948L61.3088 206.453L70.0963 211.444L79.1501 208.948H88.204L96.9915 206.453H105.246L113.768 203.126L122.289 206.453L132.408 200.631L139.864 203.126L147.853 200.631L155.841 198.136L165.96 200.631L173.416 198.136L180.34 193.145L189.66 188.154L198.98 183.996H208.3L218.153 181.5L225.076 183.996H229.071L235.728 188.154L243.45 195.64L251.439 198.136H254.368L261.025 188.154L267.949 183.996L274.074 181.5L286.057 179.005L290.051 173.183L298.839 170.687L308.958 168.192H313.218C314.905 169.024 318.384 170.687 318.81 170.687C319.236 170.687 324.669 172.351 327.331 173.183L334.255 179.005H342.51L350.499 173.183L356.091 175.678L366.742 179.005L373.399 175.678L384.85 173.183C386.181 172.351 388.951 170.687 389.377 170.687C389.803 170.687 392.75 167.915 394.17 166.529H399.496L403.49 158.211H412.011L420 149.328"
                    className="stroke-utility-brand-700"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <defs>
                    <pattern id="pattern0_17046_12129" patternContentUnits="objectBoundingBox" width="0.137931" height="0.210526">
                        <use xlinkHref="#image0_17046_12129" transform="scale(0.00107759 0.00164474)" />
                    </pattern>
                    <linearGradient id="paint0_linear_17046_12129" x1="188" y1="0" x2="188" y2="143" gradientUnits="userSpaceOnUse">
                        <stop />
                        <stop offset="1" stopOpacity="0" />
                    </linearGradient>
                    <image
                        id="image0_17046_12129"
                        width="128"
                        height="128"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAABC1BMVEVHcEz////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////V4T8nAAAAWXRSTlMAGA8KDRMRAQMIHwQFDBojCRYkBhAhHQcCMxcvGSgtOhsqKwtIFB5BNDJSFUonOCwSIEA8Yz0cIiYwDlN6Nlt0PzFEaiVGkV5gXXk5O0dfWVVMWD5PQ3NCLjeJ4YUAAAOgSURBVHja5dtnc9pAEAbgV3QEMsVgDMYN97jGcYnj9N57+/+/JJNxPKsZhPZOuzoweb54bM8Autvb2z0JRMuN/n0GIfsYpYkI20iXBxUlxCkgVgaJBTC0gcSWYCkPAHVI3AY5wTSqwp3K0PQQPiYPEGDcXuOvQQVubFoEOq9MuW/yFHFldkRqqcPSOVBDSB1nkOoM7SxPYYuuxmbWyCJC2mAcjhhrwr9aWbAV6StovBVda9MmQucwgs+UDwwfevjtvEcLLU3P4iq0baNB+Apzq+NLXL24IpTMQ98PxPmJa/eEC20LMfoJF6MoDg+49S0iL1rXceUXU3G1jKaibbbUexipbPHnARO7fNr3UAIuQ5vNLeatxeR7VBOswLj6mkGMBr1/2j3mdwoN5mOxdkBoUifDAtCFlaxCrbMrDjx7yxCgaVu1Cdo1mGumc1HHZdUNdQWJNKAuAOcbiNssWlPsZe5GbXo5IBAkIMli51VCPx9FNWA28+IBAW6Wo2ThsQgr+yA56FqCU2339YuEz6wWqRkXzW+RXiEUQw8Rh9ohD8uYUBf45y0u0omLvFr9UbjaGgds7GTsksQlhrQglx/xewGO5Nig/g8V1V/Pla0E/9mFhixIxqAorMCeZ7ScpiGia6ppYB6pWZYk/zmMXwXunIInn/M+9HX5kqqrlCPXxHUoHSh00ssAHUyHglFZswoSIFUrTBwwLUFZ8PBBbjM8rysR9wdqIFXBGhbjU+mGT6f/JJtWi+q+h6y6eZypBeAIrvWNr6Ljeif1oOEzkntFC00QUItgdB0dPVSR3Kz6Us5j4pUMHxa8k6TQOx9KrZF73hP5tMotqLWfuURvUrwe/vfMSDjU1R/dE0QocttVRrP2PESMN5QPLfqrPe6jH8gOkfpgZZVrRrldNOBQTzwkFIXNNI+lPkJVZXi/+YKwd6Zh5ndhwgsk9+nKNNDDG24jpjOque8zW+keSdVl4fWce8KdtwbWS6ZWkh+l5WnVieUgdmoTzxkfDnyCtmNB0T1NtmBrXfy1Ey+yspYrGkzgb/Fz7V7sAdFjlS5p3nQxb0q2e/7BlhLOYOcBMkgZH5oNjT41A217mncWFjBO5Uk678sjwlHKqf2+IAKYou4DNiLzWRHJDZyeNLbZ7r0B8gIMUcXqRSdq5GUbSxPTzlebiTrk/PoNuWNbEPfHBT+Vcr+a0pc1D5UP6nYshq8GdQ212xlzqE3CjeFe5JVVolvZP21KJco/U5tiAAAAAElFTkSuQmCC"
                    />
                </defs>
            </svg>
            <svg
                width="80"
                height="88"
                viewBox="0 0 80 88"
                fill="none"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                className="absolute -top-[19px] -right-11 z-10"
            >
                <g filter="url(#filter0_b_17046_12301)">
                    <rect width="72" height="72" className="fill-alpha-white/20" />
                    <rect width="72" height="72" fill="url(#pattern0_17046_12301)" />
                    <rect x="0.5" y="0.5" width="71" height="71" className="stroke-alpha-white/30" />
                </g>
                <g filter="url(#filter1_b_17046_12301)">
                    <rect x="48" y="56" width="32" height="32" className="fill-alpha-white/20" />
                    <rect x="48" y="56" width="32" height="32" fill="url(#pattern1_17046_12301)" />
                    <rect x="48.5" y="56.5" width="31" height="31" className="stroke-alpha-white/30" />
                </g>
                <defs>
                    <filter id="filter0_b_17046_12301" x="-24" y="-24" width="120" height="120" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feGaussianBlur in="BackgroundImageFix" stdDeviation="12" />
                        <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_17046_12301" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_17046_12301" result="shape" />
                    </filter>
                    <pattern id="pattern0_17046_12301" patternContentUnits="objectBoundingBox" width="1" height="1">
                        <use xlinkHref="#image0_17046_12301" transform="scale(0.0078125)" />
                    </pattern>
                    <filter id="filter1_b_17046_12301" x="24" y="32" width="80" height="80" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feGaussianBlur in="BackgroundImageFix" stdDeviation="12" />
                        <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_17046_12301" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_17046_12301" result="shape" />
                    </filter>
                    <pattern id="pattern1_17046_12301" patternContentUnits="objectBoundingBox" width="1" height="1">
                        <use xlinkHref="#image0_17046_12301" transform="scale(0.0078125)" />
                    </pattern>
                    <image
                        id="image0_17046_12301"
                        width="128"
                        height="128"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAABC1BMVEVHcEz////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////V4T8nAAAAWXRSTlMAGA8KDRMRAQMIHwQFDBojCRYkBhAhHQcCMxcvGSgtOhsqKwtIFB5BNDJSFUonOCwSIEA8Yz0cIiYwDlN6Nlt0PzFEaiVGkV5gXXk5O0dfWVVMWD5PQ3NCLjeJ4YUAAAOgSURBVHja5dtnc9pAEAbgV3QEMsVgDMYN97jGcYnj9N57+/+/JJNxPKsZhPZOuzoweb54bM8Autvb2z0JRMuN/n0GIfsYpYkI20iXBxUlxCkgVgaJBTC0gcSWYCkPAHVI3AY5wTSqwp3K0PQQPiYPEGDcXuOvQQVubFoEOq9MuW/yFHFldkRqqcPSOVBDSB1nkOoM7SxPYYuuxmbWyCJC2mAcjhhrwr9aWbAV6StovBVda9MmQucwgs+UDwwfevjtvEcLLU3P4iq0baNB+Apzq+NLXL24IpTMQ98PxPmJa/eEC20LMfoJF6MoDg+49S0iL1rXceUXU3G1jKaibbbUexipbPHnARO7fNr3UAIuQ5vNLeatxeR7VBOswLj6mkGMBr1/2j3mdwoN5mOxdkBoUifDAtCFlaxCrbMrDjx7yxCgaVu1Cdo1mGumc1HHZdUNdQWJNKAuAOcbiNssWlPsZe5GbXo5IBAkIMli51VCPx9FNWA28+IBAW6Wo2ThsQgr+yA56FqCU2339YuEz6wWqRkXzW+RXiEUQw8Rh9ohD8uYUBf45y0u0omLvFr9UbjaGgds7GTsksQlhrQglx/xewGO5Nig/g8V1V/Pla0E/9mFhixIxqAorMCeZ7ScpiGia6ppYB6pWZYk/zmMXwXunIInn/M+9HX5kqqrlCPXxHUoHSh00ssAHUyHglFZswoSIFUrTBwwLUFZ8PBBbjM8rysR9wdqIFXBGhbjU+mGT6f/JJtWi+q+h6y6eZypBeAIrvWNr6Ljeif1oOEzkntFC00QUItgdB0dPVSR3Kz6Us5j4pUMHxa8k6TQOx9KrZF73hP5tMotqLWfuURvUrwe/vfMSDjU1R/dE0QocttVRrP2PESMN5QPLfqrPe6jH8gOkfpgZZVrRrldNOBQTzwkFIXNNI+lPkJVZXi/+YKwd6Zh5ndhwgsk9+nKNNDDG24jpjOque8zW+keSdVl4fWce8KdtwbWS6ZWkh+l5WnVieUgdmoTzxkfDnyCtmNB0T1NtmBrXfy1Ey+yspYrGkzgb/Fz7V7sAdFjlS5p3nQxb0q2e/7BlhLOYOcBMkgZH5oNjT41A217mncWFjBO5Uk678sjwlHKqf2+IAKYou4DNiLzWRHJDZyeNLbZ7r0B8gIMUcXqRSdq5GUbSxPTzlebiTrk/PoNuWNbEPfHBT+Vcr+a0pc1D5UP6nYshq8GdQ212xlzqE3CjeFe5JVVolvZP21KJco/U5tiAAAAAElFTkSuQmCC"
                    />
                </defs>
            </svg>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlnsXlink="http://www.w3.org/1999/xlink" className="absolute -bottom-6 -left-10">
                <g filter="url(#filter0_b_17046_12398)">
                    <rect width="80" height="80" className="fill-alpha-white/20" />
                    <rect width="80" height="80" fill="url(#pattern0_17046_12398)" />
                    <rect x="0.5" y="0.5" width="79" height="79" className="stroke-alpha-white/30" />
                </g>
                <defs>
                    <filter id="filter0_b_17046_12398" x="-24" y="-24" width="128" height="128" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feGaussianBlur in="BackgroundImageFix" stdDeviation="12" />
                        <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_17046_12398" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_17046_12398" result="shape" />
                    </filter>
                    <pattern id="pattern0_17046_12398" patternContentUnits="objectBoundingBox" width="1" height="1">
                        <use xlinkHref="#image0_17046_12398" transform="scale(0.0078125)" />
                    </pattern>
                    <image
                        id="image0_17046_12398"
                        width="128"
                        height="128"
                        xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAMAAAD04JH5AAABC1BMVEVHcEz////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////V4T8nAAAAWXRSTlMAGA8KDRMRAQMIHwQFDBojCRYkBhAhHQcCMxcvGSgtOhsqKwtIFB5BNDJSFUonOCwSIEA8Yz0cIiYwDlN6Nlt0PzFEaiVGkV5gXXk5O0dfWVVMWD5PQ3NCLjeJ4YUAAAOgSURBVHja5dtnc9pAEAbgV3QEMsVgDMYN97jGcYnj9N57+/+/JJNxPKsZhPZOuzoweb54bM8Autvb2z0JRMuN/n0GIfsYpYkI20iXBxUlxCkgVgaJBTC0gcSWYCkPAHVI3AY5wTSqwp3K0PQQPiYPEGDcXuOvQQVubFoEOq9MuW/yFHFldkRqqcPSOVBDSB1nkOoM7SxPYYuuxmbWyCJC2mAcjhhrwr9aWbAV6StovBVda9MmQucwgs+UDwwfevjtvEcLLU3P4iq0baNB+Apzq+NLXL24IpTMQ98PxPmJa/eEC20LMfoJF6MoDg+49S0iL1rXceUXU3G1jKaibbbUexipbPHnARO7fNr3UAIuQ5vNLeatxeR7VBOswLj6mkGMBr1/2j3mdwoN5mOxdkBoUifDAtCFlaxCrbMrDjx7yxCgaVu1Cdo1mGumc1HHZdUNdQWJNKAuAOcbiNssWlPsZe5GbXo5IBAkIMli51VCPx9FNWA28+IBAW6Wo2ThsQgr+yA56FqCU2339YuEz6wWqRkXzW+RXiEUQw8Rh9ohD8uYUBf45y0u0omLvFr9UbjaGgds7GTsksQlhrQglx/xewGO5Nig/g8V1V/Pla0E/9mFhixIxqAorMCeZ7ScpiGia6ppYB6pWZYk/zmMXwXunIInn/M+9HX5kqqrlCPXxHUoHSh00ssAHUyHglFZswoSIFUrTBwwLUFZ8PBBbjM8rysR9wdqIFXBGhbjU+mGT6f/JJtWi+q+h6y6eZypBeAIrvWNr6Ljeif1oOEzkntFC00QUItgdB0dPVSR3Kz6Us5j4pUMHxa8k6TQOx9KrZF73hP5tMotqLWfuURvUrwe/vfMSDjU1R/dE0QocttVRrP2PESMN5QPLfqrPe6jH8gOkfpgZZVrRrldNOBQTzwkFIXNNI+lPkJVZXi/+YKwd6Zh5ndhwgsk9+nKNNDDG24jpjOque8zW+keSdVl4fWce8KdtwbWS6ZWkh+l5WnVieUgdmoTzxkfDnyCtmNB0T1NtmBrXfy1Ey+yspYrGkzgb/Fz7V7sAdFjlS5p3nQxb0q2e/7BlhLOYOcBMkgZH5oNjT41A217mncWFjBO5Uk678sjwlHKqf2+IAKYou4DNiLzWRHJDZyeNLbZ7r0B8gIMUcXqRSdq5GUbSxPTzlebiTrk/PoNuWNbEPfHBT+Vcr+a0pc1D5UP6nYshq8GdQ212xlzqE3CjeFe5JVVolvZP21KJco/U5tiAAAAAElFTkSuQmCC"
                    />
                </defs>
            </svg>
            <svg width="216" height="106" viewBox="0 0 216 106" fill="none" className="absolute -right-16 -bottom-12 rounded-xl">
                <g filter="url(#filter0_b_17046_12393)">
                    <path
                        d="M0 12C0 5.37258 5.37258 0 12 0H204C210.627 0 216 5.37258 216 12V94C216 100.627 210.627 106 204 106H12C5.37259 106 0 100.627 0 94V12Z"
                        className="fill-alpha-white/90"
                    />
                    <path
                        d="M24.9702 48.7273V21.4545H26.7173V48.7273H24.9702ZM30.0092 30.1797C29.9098 29.2493 29.4908 28.5249 28.7521 28.0064C28.0206 27.4879 27.0689 27.2287 25.897 27.2287C25.0732 27.2287 24.3665 27.353 23.777 27.6016C23.1875 27.8501 22.7365 28.1875 22.424 28.6136C22.1115 29.0398 21.9517 29.5263 21.9446 30.0732C21.9446 30.5277 22.0476 30.9219 22.2536 31.2557C22.4666 31.5895 22.7543 31.8736 23.1165 32.108C23.4787 32.3352 23.88 32.527 24.3203 32.6832C24.7607 32.8395 25.2045 32.9709 25.652 33.0774L27.6974 33.5888C28.5213 33.7805 29.3132 34.0398 30.0732 34.3665C30.8402 34.6932 31.5256 35.1051 32.1293 35.6023C32.7401 36.0994 33.223 36.6996 33.5781 37.4027C33.9332 38.1058 34.1108 38.9297 34.1108 39.8743C34.1108 41.1527 33.7841 42.2784 33.1307 43.2514C32.4773 44.2173 31.5327 44.9737 30.2969 45.5206C29.0682 46.0604 27.5803 46.3303 25.8331 46.3303C24.1357 46.3303 22.6619 46.0675 21.4119 45.5419C20.169 45.0163 19.196 44.2493 18.4929 43.2408C17.7969 42.2322 17.4205 41.0036 17.3636 39.5547H21.2521C21.3089 40.3146 21.5433 40.9467 21.9553 41.451C22.3672 41.9553 22.9034 42.3317 23.5639 42.5803C24.2315 42.8288 24.9773 42.9531 25.8011 42.9531C26.6605 42.9531 27.4134 42.8253 28.0597 42.5696C28.7131 42.3068 29.2244 41.9446 29.5938 41.483C29.9631 41.0142 30.1513 40.4673 30.1584 39.8423C30.1513 39.2741 29.9844 38.8054 29.6577 38.4361C29.331 38.0597 28.8729 37.7472 28.2834 37.4986C27.701 37.2429 27.0192 37.0156 26.2379 36.8168L23.7557 36.1776C21.9588 35.7159 20.5384 35.0163 19.4943 34.0788C18.4574 33.1342 17.9389 31.8807 17.9389 30.3182C17.9389 29.0327 18.2869 27.907 18.983 26.9411C19.6861 25.9751 20.6413 25.2259 21.8487 24.6932C23.0561 24.1534 24.4233 23.8835 25.9503 23.8835C27.4986 23.8835 28.8551 24.1534 30.0199 24.6932C31.1918 25.2259 32.1115 25.968 32.7791 26.9197C33.4467 27.8643 33.7912 28.951 33.8125 30.1797H30.0092ZM45.0066 46.2983C43.5861 46.2983 42.3148 46.032 41.1926 45.4993C40.0705 44.9595 39.1792 44.2209 38.5186 43.2834C37.8652 42.3459 37.5172 41.2734 37.4746 40.0661H41.3098C41.3809 40.9609 41.7679 41.6925 42.4711 42.2607C43.1742 42.8217 44.0194 43.1023 45.0066 43.1023C45.7807 43.1023 46.4696 42.9247 47.0733 42.5696C47.677 42.2145 48.1529 41.7209 48.5009 41.0888C48.8489 40.4567 49.0194 39.7358 49.0123 38.9261C49.0194 38.1023 48.8453 37.3707 48.4902 36.7315C48.1351 36.0923 47.6486 35.5916 47.0307 35.2294C46.4128 34.8601 45.7026 34.6754 44.9 34.6754C44.2466 34.6683 43.6039 34.7891 42.9718 35.0376C42.3397 35.2862 41.839 35.6129 41.4696 36.0178L37.9007 35.4318L39.0407 24.1818H51.6969V27.4844H42.3113L41.6827 33.2692H41.8105C42.2154 32.7933 42.7871 32.3991 43.5257 32.0866C44.2644 31.767 45.074 31.6072 45.9547 31.6072C47.2757 31.6072 48.4547 31.9197 49.4917 32.5447C50.5286 33.1626 51.3453 34.0149 51.9419 35.1016C52.5385 36.1882 52.8368 37.4311 52.8368 38.8303C52.8368 40.272 52.503 41.5575 51.8354 42.6868C51.1749 43.8089 50.2551 44.6932 49.0762 45.3395C47.9043 45.9787 46.5478 46.2983 45.0066 46.2983ZM64.1614 46.2983C62.5776 46.2983 61.1713 46.032 59.9426 45.4993C58.7211 44.9666 57.7623 44.2386 57.0662 43.3153C56.3773 42.3849 56.0364 41.3303 56.0435 40.1513C56.0364 39.2351 56.2353 38.3935 56.6401 37.6264C57.0449 36.8594 57.5918 36.2202 58.2807 35.7088C58.9767 35.1903 59.7509 34.8601 60.6032 34.718V34.5689C59.481 34.3203 58.5719 33.7486 57.8759 32.8537C57.187 31.9517 56.8461 30.9112 56.8532 29.7322C56.8461 28.6101 57.1586 27.6087 57.7907 26.728C58.4228 25.8473 59.2892 25.1548 60.3901 24.6506C61.4909 24.1392 62.748 23.8835 64.1614 23.8835C65.5605 23.8835 66.807 24.1392 67.9007 24.6506C69.0016 25.1548 69.8681 25.8473 70.5002 26.728C71.1394 27.6087 71.459 28.6101 71.459 29.7322C71.459 30.9112 71.1074 31.9517 70.4043 32.8537C69.7083 33.7486 68.8098 34.3203 67.709 34.5689V34.718C68.5613 34.8601 69.3283 35.1903 70.0101 35.7088C70.699 36.2202 71.2459 36.8594 71.6507 37.6264C72.0627 38.3935 72.2686 39.2351 72.2686 40.1513C72.2686 41.3303 71.9206 42.3849 71.2246 43.3153C70.5286 44.2386 69.5698 44.9666 68.3482 45.4993C67.1337 46.032 65.7381 46.2983 64.1614 46.2983ZM64.1614 43.2514C64.9782 43.2514 65.6884 43.1129 66.2921 42.8359C66.8958 42.5518 67.3645 42.1541 67.6983 41.6428C68.0321 41.1314 68.2026 40.5419 68.2097 39.8743C68.2026 39.1783 68.0215 38.5639 67.6664 38.0312C67.3184 37.4915 66.839 37.0689 66.2282 36.7635C65.6245 36.4581 64.9355 36.3054 64.1614 36.3054C63.3801 36.3054 62.6841 36.4581 62.0733 36.7635C61.4625 37.0689 60.9796 37.4915 60.6245 38.0312C60.2765 38.5639 60.106 39.1783 60.1131 39.8743C60.106 40.5419 60.2694 41.1314 60.6032 41.6428C60.937 42.147 61.4057 42.5412 62.0094 42.8253C62.6202 43.1094 63.3375 43.2514 64.1614 43.2514ZM64.1614 33.3118C64.829 33.3118 65.4185 33.1768 65.9299 32.907C66.4483 32.6371 66.8567 32.2607 67.155 31.7777C67.4533 31.2947 67.606 30.7372 67.6131 30.1051C67.606 29.4801 67.4569 28.9332 67.1657 28.4645C66.8745 27.9886 66.4696 27.6229 65.9512 27.3672C65.4327 27.1044 64.8361 26.973 64.1614 26.973C63.4725 26.973 62.8652 27.1044 62.3397 27.3672C61.8212 27.6229 61.4164 27.9886 61.1252 28.4645C60.8411 28.9332 60.7026 29.4801 60.7097 30.1051C60.7026 30.7372 60.8446 31.2947 61.1358 31.7777C61.4341 32.2536 61.8425 32.63 62.361 32.907C62.8865 33.1768 63.4867 33.3118 64.1614 33.3118ZM79.6967 43.017L79.5582 44.1889C79.4588 45.0838 79.2813 45.9929 79.0256 46.9162C78.777 47.8466 78.5142 48.7024 78.2372 49.4837C77.9602 50.2649 77.7365 50.8793 77.5661 51.3267H74.9666C75.0661 50.8935 75.201 50.304 75.3714 49.5582C75.549 48.8125 75.7195 47.9744 75.8828 47.044C76.0462 46.1136 76.1563 45.169 76.2131 44.2102L76.2876 43.017H79.6967ZM90.1531 24.1818V46H86.2006V28.0277H86.0728L80.9698 31.2876V27.6655L86.3924 24.1818H90.1531ZM95.2987 41.9517V38.8089L104.556 24.1818H107.177V28.6562H105.579L99.3469 38.532V38.7024H112.27V41.9517H95.2987ZM105.707 46V40.9929L105.75 39.5866V24.1818H109.478V46H105.707ZM115.279 41.9517V38.8089L124.537 24.1818H127.158V28.6562H125.56L119.327 38.532V38.7024H132.25V41.9517H115.279ZM125.688 46V40.9929L125.73 39.5866V24.1818H129.459V46H125.688ZM137.457 46.2344C136.811 46.2344 136.257 46.0071 135.795 45.5526C135.333 45.098 135.106 44.544 135.113 43.8906C135.106 43.2514 135.333 42.7045 135.795 42.25C136.257 41.7955 136.811 41.5682 137.457 41.5682C138.082 41.5682 138.625 41.7955 139.087 42.25C139.556 42.7045 139.794 43.2514 139.801 43.8906C139.794 44.3239 139.68 44.718 139.46 45.0732C139.247 45.4283 138.963 45.7124 138.607 45.9254C138.259 46.1314 137.876 46.2344 137.457 46.2344ZM150.955 46.4155C149.2 46.4155 147.695 45.9716 146.438 45.0838C145.188 44.1889 144.225 42.8999 143.551 41.2166C142.883 39.5263 142.549 37.4915 142.549 35.1122C142.556 32.733 142.894 30.7088 143.561 29.0398C144.236 27.3636 145.198 26.0852 146.448 25.2045C147.705 24.3239 149.208 23.8835 150.955 23.8835C152.702 23.8835 154.204 24.3239 155.461 25.2045C156.718 26.0852 157.681 27.3636 158.348 29.0398C159.023 30.7159 159.36 32.7401 159.36 35.1122C159.36 37.4986 159.023 39.5369 158.348 41.2273C157.681 42.9105 156.718 44.196 155.461 45.0838C154.211 45.9716 152.709 46.4155 150.955 46.4155ZM150.955 43.081C152.318 43.081 153.394 42.4098 154.183 41.0675C154.978 39.718 155.376 37.733 155.376 35.1122C155.376 33.3793 155.195 31.9233 154.833 30.7443C154.47 29.5653 153.959 28.6776 153.298 28.081C152.638 27.4773 151.857 27.1754 150.955 27.1754C149.598 27.1754 148.526 27.8501 147.737 29.1996C146.949 30.5419 146.551 32.5128 146.544 35.1122C146.537 36.8523 146.711 38.3153 147.066 39.5014C147.428 40.6875 147.94 41.5824 148.6 42.1861C149.261 42.7827 150.046 43.081 150.955 43.081ZM170.964 46.4155C169.21 46.4155 167.705 45.9716 166.447 45.0838C165.197 44.1889 164.235 42.8999 163.56 41.2166C162.893 39.5263 162.559 37.4915 162.559 35.1122C162.566 32.733 162.903 30.7088 163.571 29.0398C164.246 27.3636 165.208 26.0852 166.458 25.2045C167.715 24.3239 169.217 23.8835 170.964 23.8835C172.712 23.8835 174.214 24.3239 175.471 25.2045C176.728 26.0852 177.69 27.3636 178.358 29.0398C179.033 30.7159 179.37 32.7401 179.37 35.1122C179.37 37.4986 179.033 39.5369 178.358 41.2273C177.69 42.9105 176.728 44.196 175.471 45.0838C174.221 45.9716 172.719 46.4155 170.964 46.4155ZM170.964 43.081C172.328 43.081 173.404 42.4098 174.192 41.0675C174.988 39.718 175.386 37.733 175.386 35.1122C175.386 33.3793 175.205 31.9233 174.842 30.7443C174.48 29.5653 173.969 28.6776 173.308 28.081C172.648 27.4773 171.866 27.1754 170.964 27.1754C169.608 27.1754 168.536 27.8501 167.747 29.1996C166.959 30.5419 166.561 32.5128 166.554 35.1122C166.547 36.8523 166.721 38.3153 167.076 39.5014C167.438 40.6875 167.95 41.5824 168.61 42.1861C169.271 42.7827 170.055 43.081 170.964 43.081Z"
                        className="fill-current text-primary"
                    />
                    <g clipPath="url(#clip0_17046_12393)">
                        <path
                            d="M34.3327 75.8334L27.7755 82.3906C27.4455 82.7206 27.2805 82.8856 27.0902 82.9474C26.9228 83.0018 26.7425 83.0018 26.5752 82.9474C26.3849 82.8856 26.2199 82.7206 25.8899 82.3906L23.6088 80.1095C23.2788 79.7795 23.1138 79.6145 22.9235 79.5527C22.7562 79.4983 22.5759 79.4983 22.4085 79.5527C22.2182 79.6145 22.0532 79.7795 21.7232 80.1095L17.666 84.1667M34.3327 75.8334H28.4993M34.3327 75.8334V81.6667"
                            className="stroke-fg-success-secondary"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </g>
                    <path
                        d="M44.349 86.2727V73.5455H45.1643V86.2727H44.349ZM46.8994 77.4929C46.8464 77.0223 46.6276 76.6577 46.2432 76.3991C45.8587 76.1373 45.3748 76.0064 44.7915 76.0064C44.3738 76.0064 44.0126 76.0727 43.7077 76.2053C43.4027 76.3345 43.1657 76.5135 42.9967 76.7422C42.831 76.9676 42.7481 77.2244 42.7481 77.5128C42.7481 77.7547 42.8045 77.9635 42.9172 78.1392C43.0332 78.3149 43.184 78.4624 43.3696 78.5817C43.5585 78.6977 43.7607 78.7955 43.9761 78.875C44.1916 78.9512 44.3987 79.0142 44.5976 79.0639L45.5919 79.3224C45.9167 79.402 46.2498 79.5097 46.5912 79.6456C46.9326 79.7815 47.2491 79.9605 47.5407 80.1825C47.8324 80.4046 48.0677 80.6797 48.2467 81.0078C48.429 81.3359 48.5202 81.7287 48.5202 82.1861C48.5202 82.7628 48.371 83.2749 48.0727 83.7223C47.7777 84.1697 47.3485 84.5227 46.7851 84.7812C46.2249 85.0398 45.5471 85.169 44.7517 85.169C43.9894 85.169 43.3298 85.0481 42.773 84.8061C42.2162 84.5642 41.7803 84.2211 41.4655 83.777C41.1506 83.3295 40.9766 82.7992 40.9434 82.1861H42.4846C42.5145 82.554 42.6338 82.8606 42.8426 83.1058C43.0547 83.3478 43.3248 83.5284 43.653 83.6477C43.9844 83.7637 44.3473 83.8217 44.7417 83.8217C45.1759 83.8217 45.5621 83.7538 45.9001 83.6179C46.2415 83.4787 46.51 83.2865 46.7055 83.0412C46.9011 82.7926 46.9988 82.5026 46.9988 82.1712C46.9988 81.8696 46.9127 81.6226 46.7403 81.4304C46.5713 81.2382 46.3409 81.0791 46.0493 80.9531C45.7609 80.8272 45.4345 80.7161 45.0699 80.62L43.8667 80.2919C43.0514 80.0698 42.4051 79.7434 41.9278 79.3125C41.4539 78.8816 41.2169 78.3116 41.2169 77.6023C41.2169 77.0156 41.376 76.5036 41.6942 76.0661C42.0123 75.6286 42.4432 75.2888 42.9868 75.0469C43.5303 74.8016 44.1435 74.679 44.8263 74.679C45.5157 74.679 46.1238 74.8 46.6508 75.0419C47.1811 75.2839 47.5988 75.617 47.9037 76.0412C48.2086 76.4621 48.3677 76.946 48.3809 77.4929H46.8994ZM50.2167 85V83.8864L53.662 80.3168C54.0299 79.929 54.3332 79.5893 54.5718 79.2976C54.8138 79.0026 54.9944 78.7225 55.1137 78.4574C55.233 78.1922 55.2927 77.9105 55.2927 77.6122C55.2927 77.2741 55.2132 76.9825 55.0541 76.7372C54.895 76.4886 54.6779 76.2981 54.4028 76.1655C54.1277 76.0296 53.8178 75.9616 53.4731 75.9616C53.1085 75.9616 52.7903 76.0362 52.5186 76.1854C52.2468 76.3345 52.038 76.545 51.8921 76.8168C51.7463 77.0885 51.6734 77.4067 51.6734 77.7713H50.2068C50.2068 77.1515 50.3493 76.6096 50.6343 76.1456C50.9194 75.6816 51.3105 75.322 51.8076 75.0668C52.3048 74.8082 52.8699 74.679 53.5029 74.679C54.1426 74.679 54.7061 74.8066 55.1933 75.0618C55.6838 75.3137 56.0666 75.6584 56.3417 76.0959C56.6168 76.5301 56.7544 77.0206 56.7544 77.5675C56.7544 77.9453 56.6831 78.3149 56.5406 78.6761C56.4014 79.0374 56.1578 79.4401 55.8097 79.8842C55.4617 80.325 54.9778 80.8603 54.358 81.4901L52.3346 83.608V83.6825H56.9184V85H50.2167ZM60.7565 83.608L60.6819 84.1499C60.6322 84.5476 60.5477 84.9619 60.4284 85.3928C60.3124 85.8269 60.1914 86.2296 60.0654 86.6009C59.9428 86.9721 59.8417 87.267 59.7622 87.4858H58.7082C58.7513 87.2803 58.8109 87.0019 58.8872 86.6506C58.9634 86.3026 59.038 85.9131 59.1109 85.4822C59.1838 85.0514 59.2385 84.6122 59.2749 84.1648L59.3247 83.608H60.7565ZM62.8358 85V83.8864L66.2812 80.3168C66.6491 79.929 66.9523 79.5893 67.191 79.2976C67.4329 79.0026 67.6135 78.7225 67.7329 78.4574C67.8522 78.1922 67.9118 77.9105 67.9118 77.6122C67.9118 77.2741 67.8323 76.9825 67.6732 76.7372C67.5141 76.4886 67.297 76.2981 67.0219 76.1655C66.7468 76.0296 66.4369 75.9616 66.0922 75.9616C65.7277 75.9616 65.4095 76.0362 65.1377 76.1854C64.8659 76.3345 64.6571 76.545 64.5113 76.8168C64.3654 77.0885 64.2925 77.4067 64.2925 77.7713H62.8259C62.8259 77.1515 62.9684 76.6096 63.2535 76.1456C63.5385 75.6816 63.9296 75.322 64.4268 75.0668C64.9239 74.8082 65.489 74.679 66.1221 74.679C66.7617 74.679 67.3252 74.8066 67.8124 75.0618C68.3029 75.3137 68.6858 75.6584 68.9608 76.0959C69.2359 76.5301 69.3735 77.0206 69.3735 77.5675C69.3735 77.9453 69.3022 78.3149 69.1597 78.6761C69.0205 79.0374 68.7769 79.4401 68.4289 79.8842C68.0809 80.325 67.597 80.8603 66.9772 81.4901L64.9537 83.608V83.6825H69.5376V85H62.8358ZM74.9765 85.1392C74.5224 85.1326 74.075 85.0497 73.6341 84.8906C73.1966 84.7315 72.7989 84.4664 72.441 84.0952C72.083 83.724 71.7963 83.2251 71.5809 82.5987C71.3688 81.9723 71.2627 81.1901 71.2627 80.2521C71.2627 79.3639 71.3505 78.575 71.5262 77.8857C71.7052 77.1963 71.962 76.6146 72.2968 76.1406C72.6315 75.6634 73.0359 75.3004 73.5099 75.0518C73.9838 74.8033 74.5158 74.679 75.1057 74.679C75.7123 74.679 76.2509 74.7983 76.7215 75.0369C77.1921 75.2756 77.5733 75.6054 77.865 76.0263C78.1599 76.4472 78.3472 76.9261 78.4268 77.4631H76.9104C76.8077 77.0388 76.6038 76.6925 76.2989 76.424C75.994 76.1555 75.5963 76.0213 75.1057 76.0213C74.36 76.0213 73.7783 76.3461 73.3607 76.9957C72.9464 77.6454 72.7376 78.5485 72.7343 79.7053H72.8089C72.9845 79.4169 73.2 79.1716 73.4552 78.9695C73.7137 78.764 74.002 78.6065 74.3202 78.4972C74.6417 78.3845 74.9798 78.3281 75.3344 78.3281C75.9244 78.3281 76.458 78.4723 76.9353 78.7607C77.4159 79.0457 77.7987 79.4401 78.0837 79.9439C78.3688 80.4477 78.5113 81.0244 78.5113 81.674C78.5113 82.3236 78.3638 82.9119 78.0688 83.4389C77.7771 83.9659 77.3662 84.3835 76.8358 84.6918C76.3055 84.9967 75.6858 85.1458 74.9765 85.1392ZM74.9715 83.8466C75.3626 83.8466 75.7123 83.7505 76.0205 83.5582C76.3287 83.366 76.5724 83.1075 76.7513 82.7827C76.9303 82.4579 77.0198 82.0949 77.0198 81.6939C77.0198 81.3028 76.932 80.9465 76.7563 80.625C76.584 80.3035 76.3453 80.0483 76.0404 79.8594C75.7388 79.6705 75.3941 79.576 75.0063 79.576C74.7113 79.576 74.4379 79.6323 74.186 79.745C73.9374 79.8577 73.7187 80.0135 73.5297 80.2124C73.3408 80.4112 73.1917 80.6399 73.0823 80.8984C72.9762 81.1536 72.9232 81.4238 72.9232 81.7088C72.9232 82.09 73.011 82.4429 73.1867 82.7678C73.3657 83.0926 73.6093 83.3544 73.9175 83.5533C74.2291 83.7488 74.5804 83.8466 74.9715 83.8466ZM80.1084 83.0114V81.7685L84.5083 74.8182H85.4877V76.6477H84.8662L81.7192 81.6293V81.7088H87.7497V83.0114H80.1084ZM84.9358 85V82.6335L84.9458 82.0668V74.8182H86.4024V85H84.9358ZM90.0988 85.0945C89.827 85.0945 89.5934 84.9983 89.3978 84.8061C89.2023 84.6106 89.1045 84.3752 89.1045 84.1001C89.1045 83.8284 89.2023 83.5964 89.3978 83.4041C89.5934 83.2086 89.827 83.1108 90.0988 83.1108C90.3706 83.1108 90.6043 83.2086 90.7998 83.4041C90.9954 83.5964 91.0931 83.8284 91.0931 84.1001C91.0931 84.2824 91.0467 84.4498 90.9539 84.6023C90.8644 84.7514 90.7451 84.8707 90.596 84.9602C90.4468 85.0497 90.2811 85.0945 90.0988 85.0945ZM96.24 85.169C95.4545 85.1657 94.7833 84.9586 94.2265 84.5476C93.6697 84.1366 93.2438 83.5384 92.9488 82.7528C92.6538 81.9673 92.5063 81.0211 92.5063 79.9141C92.5063 78.8104 92.6538 77.8674 92.9488 77.0852C93.2471 76.303 93.6746 75.7064 94.2314 75.2955C94.7916 74.8845 95.4611 74.679 96.24 74.679C97.0189 74.679 97.6867 74.8861 98.2435 75.3004C98.8003 75.7114 99.2262 76.308 99.5212 77.0902C99.8195 77.8691 99.9687 78.8104 99.9687 79.9141C99.9687 81.0244 99.8212 81.9723 99.5262 82.7578C99.2312 83.54 98.8053 84.1383 98.2485 84.5526C97.6917 84.9635 97.0222 85.169 96.24 85.169ZM96.24 83.8416C96.9294 83.8416 97.468 83.5052 97.8557 82.8324C98.2468 82.1596 98.4424 81.1868 98.4424 79.9141C98.4424 79.0689 98.3529 78.3546 98.1739 77.7713C97.9983 77.1847 97.7447 76.7405 97.4133 76.4389C97.0851 76.134 96.694 75.9815 96.24 75.9815C95.5539 75.9815 95.0153 76.3196 94.6242 76.9957C94.2331 77.6719 94.0359 78.6446 94.0326 79.9141C94.0326 80.7625 94.1204 81.4801 94.2961 82.0668C94.4751 82.6501 94.7286 83.0926 95.0567 83.3942C95.3849 83.6925 95.7793 83.8416 96.24 83.8416ZM105.277 85.169C104.492 85.1657 103.82 84.9586 103.264 84.5476C102.707 84.1366 102.281 83.5384 101.986 82.7528C101.691 81.9673 101.543 81.0211 101.543 79.9141C101.543 78.8104 101.691 77.8674 101.986 77.0852C102.284 76.303 102.712 75.7064 103.269 75.2955C103.829 74.8845 104.498 74.679 105.277 74.679C106.056 74.679 106.724 74.8861 107.281 75.3004C107.837 75.7114 108.263 76.308 108.558 77.0902C108.857 77.8691 109.006 78.8104 109.006 79.9141C109.006 81.0244 108.858 81.9723 108.563 82.7578C108.268 83.54 107.842 84.1383 107.286 84.5526C106.729 84.9635 106.059 85.169 105.277 85.169ZM105.277 83.8416C105.966 83.8416 106.505 83.5052 106.893 82.8324C107.284 82.1596 107.479 81.1868 107.479 79.9141C107.479 79.0689 107.39 78.3546 107.211 77.7713C107.035 77.1847 106.782 76.7405 106.45 76.4389C106.122 76.134 105.731 75.9815 105.277 75.9815C104.591 75.9815 104.052 76.3196 103.661 76.9957C103.27 77.6719 103.073 78.6446 103.07 79.9141C103.07 80.7625 103.158 81.4801 103.333 82.0668C103.512 82.6501 103.766 83.0926 104.094 83.3942C104.422 83.6925 104.816 83.8416 105.277 83.8416ZM114.927 79.9091C114.927 78.6629 115.091 77.5161 115.419 76.4688C115.747 75.4214 116.226 74.4553 116.856 73.5703H118.218C117.973 73.8984 117.744 74.3011 117.532 74.7784C117.32 75.2557 117.134 75.7794 116.975 76.3494C116.816 76.9162 116.692 77.5045 116.602 78.1143C116.513 78.7209 116.468 79.3191 116.468 79.9091C116.468 80.6979 116.546 81.4967 116.702 82.3054C116.858 83.1141 117.068 83.8648 117.333 84.5575C117.598 85.2502 117.893 85.8153 118.218 86.2528H116.856C116.226 85.3679 115.747 84.4018 115.419 83.3544C115.091 82.3071 114.927 81.1586 114.927 79.9091ZM122.778 83.2898V76.5682H124.116V83.2898H122.778ZM120.089 80.5952V79.2628H126.81V80.5952H120.089ZM132.953 74.8182V85H131.411V76.3594H131.352L128.916 77.9503V76.4787L131.456 74.8182H132.953ZM135.493 83.0114V81.7685L139.893 74.8182H140.872V76.6477H140.251L137.104 81.6293V81.7088H143.134V83.0114H135.493ZM140.321 85V82.6335L140.331 82.0668V74.8182H141.787V85H140.321ZM150.182 83.0909V82.554C150.182 82.1695 150.261 81.8182 150.42 81.5C150.583 81.1785 150.818 80.9216 151.126 80.7294C151.438 80.5339 151.814 80.4361 152.255 80.4361C152.706 80.4361 153.083 80.5322 153.388 80.7244C153.693 80.9167 153.924 81.1735 154.079 81.495C154.239 81.8165 154.318 82.1695 154.318 82.554V83.0909C154.318 83.4754 154.239 83.8284 154.079 84.1499C153.92 84.468 153.687 84.7249 153.378 84.9205C153.074 85.1127 152.699 85.2088 152.255 85.2088C151.807 85.2088 151.43 85.1127 151.121 84.9205C150.813 84.7249 150.579 84.468 150.42 84.1499C150.261 83.8284 150.182 83.4754 150.182 83.0909ZM151.34 82.554V83.0909C151.34 83.3759 151.408 83.6345 151.544 83.8665C151.68 84.0985 151.917 84.2145 152.255 84.2145C152.59 84.2145 152.823 84.0985 152.956 83.8665C153.088 83.6345 153.155 83.3759 153.155 83.0909V82.554C153.155 82.2689 153.09 82.0104 152.961 81.7784C152.835 81.5464 152.6 81.4304 152.255 81.4304C151.923 81.4304 151.688 81.5464 151.549 81.7784C151.41 82.0104 151.34 82.2689 151.34 82.554ZM145.061 77.2642V76.7273C145.061 76.3428 145.141 75.9898 145.3 75.6683C145.462 75.3468 145.697 75.09 146.006 74.8977C146.317 74.7055 146.693 74.6094 147.134 74.6094C147.585 74.6094 147.963 74.7055 148.268 74.8977C148.573 75.09 148.803 75.3468 148.959 75.6683C149.114 75.9898 149.192 76.3428 149.192 76.7273V77.2642C149.192 77.6487 149.113 78.0017 148.954 78.3232C148.798 78.6413 148.566 78.8982 148.258 79.0938C147.953 79.286 147.578 79.3821 147.134 79.3821C146.683 79.3821 146.304 79.286 145.996 79.0938C145.691 78.8982 145.459 78.6413 145.3 78.3232C145.141 78.0017 145.061 77.6487 145.061 77.2642ZM146.224 76.7273V77.2642C146.224 77.5492 146.291 77.8078 146.423 78.0398C146.559 78.2718 146.796 78.3878 147.134 78.3878C147.466 78.3878 147.698 78.2718 147.83 78.0398C147.966 77.8078 148.034 77.5492 148.034 77.2642V76.7273C148.034 76.4422 147.969 76.1837 147.84 75.9517C147.711 75.7197 147.476 75.6037 147.134 75.6037C146.803 75.6037 146.567 75.7197 146.428 75.9517C146.292 76.1837 146.224 76.4422 146.224 76.7273ZM145.533 85L152.533 74.8182H153.722L146.722 85H145.533ZM159.339 79.9091C159.339 81.1586 159.175 82.3071 158.847 83.3544C158.519 84.4018 158.04 85.3679 157.41 86.2528H156.048C156.293 85.9247 156.522 85.522 156.734 85.0447C156.946 84.5675 157.132 84.0455 157.291 83.4787C157.45 82.9086 157.574 82.3187 157.664 81.7088C157.753 81.099 157.798 80.4991 157.798 79.9091C157.798 79.1236 157.72 78.3265 157.565 77.5178C157.409 76.709 157.198 75.9583 156.933 75.2656C156.668 74.5729 156.373 74.0078 156.048 73.5703H157.41C158.04 74.4553 158.519 75.4214 158.847 76.4688C159.175 77.5161 159.339 78.6629 159.339 79.9091Z"
                        className="fill-current text-success-primary"
                    />
                </g>
                <defs>
                    <filter id="filter0_b_17046_12393" x="-16" y="-16" width="248" height="138" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feGaussianBlur in="BackgroundImageFix" stdDeviation="8" />
                        <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_17046_12393" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_17046_12393" result="shape" />
                    </filter>
                    <clipPath id="clip0_17046_12393">
                        <rect width="20" height="20" fill="white" transform="translate(16 70)" />
                    </clipPath>
                </defs>
            </svg>
            <svg width="280" height="148" viewBox="0 0 280 148" fill="none" className="absolute -top-12 -left-12 rounded-xl shadow-2xl">
                <g filter="url(#filter0_b_17046_12382)">
                    <path
                        d="M0 12C0 5.37258 5.37258 0 12 0H268C274.627 0 280 5.37258 280 12V136C280 142.627 274.627 148 268 148H12C5.37259 148 0 142.627 0 136V12Z"
                        className="fill-alpha-white/90"
                    />
                    <path
                        d="M23.4716 25.5625C23.4186 25.0663 23.1951 24.6799 22.8011 24.4034C22.411 24.1269 21.9034 23.9886 21.2784 23.9886C20.839 23.9886 20.4621 24.0549 20.1477 24.1875C19.8333 24.3201 19.5928 24.5 19.4261 24.7273C19.2595 24.9545 19.1742 25.214 19.1705 25.5057C19.1705 25.7481 19.2254 25.9583 19.3352 26.1364C19.4489 26.3144 19.6023 26.4659 19.7955 26.5909C19.9886 26.7121 20.2027 26.8144 20.4375 26.8977C20.6723 26.9811 20.9091 27.0511 21.1477 27.108L22.2386 27.3807C22.678 27.483 23.1004 27.6212 23.5057 27.7955C23.9148 27.9697 24.2803 28.1894 24.6023 28.4545C24.928 28.7197 25.1856 29.0398 25.375 29.4148C25.5644 29.7898 25.6591 30.2292 25.6591 30.733C25.6591 31.4148 25.4848 32.0152 25.1364 32.5341C24.7879 33.0492 24.2841 33.4527 23.625 33.7443C22.9697 34.0322 22.1761 34.1761 21.2443 34.1761C20.339 34.1761 19.553 34.036 18.8864 33.7557C18.2235 33.4754 17.7045 33.0663 17.3295 32.5284C16.9583 31.9905 16.7576 31.3352 16.7273 30.5625H18.8011C18.8314 30.9678 18.9564 31.3049 19.1761 31.5739C19.3958 31.8428 19.6818 32.0436 20.0341 32.1761C20.3902 32.3087 20.7879 32.375 21.2273 32.375C21.6856 32.375 22.0871 32.3068 22.4318 32.1705C22.7803 32.0303 23.053 31.8371 23.25 31.5909C23.447 31.3409 23.5473 31.0492 23.5511 30.7159C23.5473 30.4129 23.4583 30.1629 23.2841 29.9659C23.1098 29.7652 22.8655 29.5985 22.5511 29.4659C22.2405 29.3295 21.8769 29.2083 21.4602 29.1023L20.1364 28.7614C19.178 28.5152 18.4205 28.142 17.8636 27.642C17.3106 27.1383 17.0341 26.4697 17.0341 25.6364C17.0341 24.9508 17.2197 24.3504 17.5909 23.8352C17.9659 23.3201 18.4754 22.9205 19.1193 22.6364C19.7633 22.3485 20.4924 22.2045 21.3068 22.2045C22.1326 22.2045 22.8561 22.3485 23.4773 22.6364C24.1023 22.9205 24.5928 23.3163 24.9489 23.8239C25.3049 24.3277 25.4886 24.9072 25.5 25.5625H23.4716ZM29.9588 34.1761C29.4058 34.1761 28.9077 34.0777 28.4645 33.8807C28.0251 33.6799 27.6766 33.3845 27.419 32.9943C27.1652 32.6042 27.0384 32.1231 27.0384 31.5511C27.0384 31.0587 27.1293 30.6515 27.3111 30.3295C27.4929 30.0076 27.741 29.75 28.0554 29.5568C28.3698 29.3636 28.724 29.2178 29.1179 29.1193C29.5156 29.017 29.9266 28.9432 30.3509 28.8977C30.8622 28.8447 31.277 28.7973 31.5952 28.7557C31.9134 28.7102 32.1444 28.642 32.2884 28.5511C32.4361 28.4564 32.5099 28.3106 32.5099 28.1136V28.0795C32.5099 27.6515 32.383 27.3201 32.1293 27.0852C31.8755 26.8504 31.5099 26.733 31.0327 26.733C30.5289 26.733 30.1293 26.8428 29.8338 27.0625C29.5421 27.2822 29.3452 27.5417 29.2429 27.8409L27.3224 27.5682C27.474 27.0379 27.724 26.5947 28.0724 26.2386C28.4209 25.8788 28.8471 25.6098 29.3509 25.4318C29.8546 25.25 30.4115 25.1591 31.0213 25.1591C31.4418 25.1591 31.8603 25.2083 32.277 25.3068C32.6937 25.4053 33.0743 25.5682 33.419 25.7955C33.7637 26.0189 34.0402 26.3239 34.2486 26.7102C34.4607 27.0966 34.5668 27.5795 34.5668 28.1591V34H32.5895V32.8011H32.5213C32.3963 33.0436 32.2202 33.2708 31.9929 33.483C31.7694 33.6913 31.4872 33.8598 31.1463 33.9886C30.8092 34.1136 30.4134 34.1761 29.9588 34.1761ZM30.4929 32.6648C30.9058 32.6648 31.2637 32.5833 31.5668 32.4205C31.8698 32.2538 32.1027 32.0341 32.2656 31.7614C32.4323 31.4886 32.5156 31.1913 32.5156 30.8693V29.8409C32.4512 29.8939 32.3414 29.9432 32.1861 29.9886C32.0346 30.0341 31.8641 30.0739 31.6747 30.108C31.4853 30.142 31.2978 30.1723 31.1122 30.1989C30.9266 30.2254 30.7656 30.2481 30.6293 30.267C30.3224 30.3087 30.0478 30.3769 29.8054 30.4716C29.563 30.5663 29.3717 30.6989 29.2315 30.8693C29.0914 31.036 29.0213 31.2519 29.0213 31.517C29.0213 31.8958 29.1596 32.1818 29.4361 32.375C29.7126 32.5682 30.0649 32.6648 30.4929 32.6648ZM38.6918 22.3636V34H36.6349V22.3636H38.6918ZM44.6705 34.1705C43.7955 34.1705 43.0398 33.9886 42.4034 33.625C41.7708 33.2576 41.2841 32.7386 40.9432 32.0682C40.6023 31.3939 40.4318 30.6004 40.4318 29.6875C40.4318 28.7898 40.6023 28.0019 40.9432 27.3239C41.2879 26.642 41.7689 26.1117 42.3864 25.733C43.0038 25.3504 43.7292 25.1591 44.5625 25.1591C45.1004 25.1591 45.608 25.2462 46.0852 25.4205C46.5663 25.5909 46.9905 25.8561 47.358 26.2159C47.7292 26.5758 48.0208 27.0341 48.233 27.5909C48.4451 28.1439 48.5511 28.803 48.5511 29.5682V30.1989H41.3977V28.8125H46.5795C46.5758 28.4186 46.4905 28.0682 46.3239 27.7614C46.1572 27.4508 45.9242 27.2064 45.625 27.0284C45.3295 26.8504 44.9848 26.7614 44.5909 26.7614C44.1705 26.7614 43.8011 26.8636 43.483 27.0682C43.1648 27.2689 42.9167 27.5341 42.7386 27.8636C42.5644 28.1894 42.4754 28.5473 42.4716 28.9375V30.1477C42.4716 30.6553 42.5644 31.0909 42.75 31.4545C42.9356 31.8144 43.1951 32.0909 43.5284 32.2841C43.8617 32.4735 44.2519 32.5682 44.6989 32.5682C44.9981 32.5682 45.2689 32.5265 45.5114 32.4432C45.7538 32.3561 45.964 32.2292 46.142 32.0625C46.3201 31.8958 46.4545 31.6894 46.5455 31.4432L48.4659 31.6591C48.3447 32.1667 48.1136 32.6098 47.7727 32.9886C47.4356 33.3636 47.0038 33.6553 46.4773 33.8636C45.9508 34.0682 45.3485 34.1705 44.6705 34.1705ZM57.1889 27.5795L55.3139 27.7841C55.2609 27.5947 55.1681 27.4167 55.0355 27.25C54.9067 27.0833 54.7325 26.9489 54.5128 26.8466C54.2931 26.7443 54.0241 26.6932 53.706 26.6932C53.2779 26.6932 52.9181 26.786 52.6264 26.9716C52.3385 27.1572 52.1965 27.3977 52.2003 27.6932C52.1965 27.947 52.2893 28.1534 52.4787 28.3125C52.6719 28.4716 52.9901 28.6023 53.4332 28.7045L54.9219 29.0227C55.7476 29.2008 56.3613 29.483 56.7628 29.8693C57.1681 30.2557 57.3726 30.7614 57.3764 31.3864C57.3726 31.9356 57.2116 32.4205 56.8935 32.8409C56.5791 33.2576 56.1416 33.5833 55.581 33.8182C55.0204 34.053 54.3764 34.1705 53.6491 34.1705C52.581 34.1705 51.7211 33.947 51.0696 33.5C50.4181 33.0492 50.0298 32.4223 49.9048 31.6193L51.9105 31.4261C52.0014 31.8201 52.1946 32.1174 52.4901 32.3182C52.7855 32.5189 53.17 32.6193 53.6435 32.6193C54.1321 32.6193 54.5241 32.5189 54.8196 32.3182C55.1188 32.1174 55.2685 31.8693 55.2685 31.5739C55.2685 31.3239 55.1719 31.1174 54.9787 30.9545C54.7893 30.7917 54.4938 30.6667 54.0923 30.5795L52.6037 30.267C51.7666 30.0928 51.1473 29.7992 50.7457 29.3864C50.3442 28.9697 50.1454 28.4432 50.1491 27.8068C50.1454 27.2689 50.2912 26.803 50.5866 26.4091C50.8859 26.0114 51.3007 25.7045 51.831 25.4886C52.3651 25.2689 52.9806 25.1591 53.6776 25.1591C54.7003 25.1591 55.5052 25.3769 56.0923 25.8125C56.6832 26.2481 57.0488 26.8371 57.1889 27.5795ZM65.5526 34.1761C64.9995 34.1761 64.5014 34.0777 64.0582 33.8807C63.6188 33.6799 63.2704 33.3845 63.0128 32.9943C62.759 32.6042 62.6321 32.1231 62.6321 31.5511C62.6321 31.0587 62.723 30.6515 62.9048 30.3295C63.0866 30.0076 63.3348 29.75 63.6491 29.5568C63.9635 29.3636 64.3177 29.2178 64.7116 29.1193C65.1094 29.017 65.5204 28.9432 65.9446 28.8977C66.456 28.8447 66.8707 28.7973 67.1889 28.7557C67.5071 28.7102 67.7382 28.642 67.8821 28.5511C68.0298 28.4564 68.1037 28.3106 68.1037 28.1136V28.0795C68.1037 27.6515 67.9768 27.3201 67.723 27.0852C67.4692 26.8504 67.1037 26.733 66.6264 26.733C66.1226 26.733 65.723 26.8428 65.4276 27.0625C65.1359 27.2822 64.9389 27.5417 64.8366 27.8409L62.9162 27.5682C63.0677 27.0379 63.3177 26.5947 63.6662 26.2386C64.0147 25.8788 64.4408 25.6098 64.9446 25.4318C65.4484 25.25 66.0052 25.1591 66.6151 25.1591C67.0355 25.1591 67.4541 25.2083 67.8707 25.3068C68.2874 25.4053 68.6681 25.5682 69.0128 25.7955C69.3575 26.0189 69.634 26.3239 69.8423 26.7102C70.0545 27.0966 70.1605 27.5795 70.1605 28.1591V34H68.1832V32.8011H68.1151C67.9901 33.0436 67.8139 33.2708 67.5866 33.483C67.3632 33.6913 67.081 33.8598 66.7401 33.9886C66.4029 34.1136 66.0071 34.1761 65.5526 34.1761ZM66.0866 32.6648C66.4995 32.6648 66.8575 32.5833 67.1605 32.4205C67.4635 32.2538 67.6965 32.0341 67.8594 31.7614C68.026 31.4886 68.1094 31.1913 68.1094 30.8693V29.8409C68.045 29.8939 67.9351 29.9432 67.7798 29.9886C67.6283 30.0341 67.4579 30.0739 67.2685 30.108C67.0791 30.142 66.8916 30.1723 66.706 30.1989C66.5204 30.2254 66.3594 30.2481 66.223 30.267C65.9162 30.3087 65.6416 30.3769 65.3991 30.4716C65.1567 30.5663 64.9654 30.6989 64.8253 30.8693C64.6851 31.036 64.6151 31.2519 64.6151 31.517C64.6151 31.8958 64.7533 32.1818 65.0298 32.375C65.3063 32.5682 65.6586 32.6648 66.0866 32.6648ZM76.0355 34.1705C75.1643 34.1705 74.4162 33.9792 73.7912 33.5966C73.17 33.214 72.6908 32.6856 72.3537 32.0114C72.0204 31.3333 71.8537 30.553 71.8537 29.6705C71.8537 28.7841 72.0241 28.0019 72.3651 27.3239C72.706 26.642 73.187 26.1117 73.8082 25.733C74.4332 25.3504 75.1719 25.1591 76.0241 25.1591C76.7325 25.1591 77.3594 25.2898 77.9048 25.5511C78.4541 25.8087 78.8916 26.1742 79.2173 26.6477C79.5431 27.1174 79.7287 27.6667 79.7741 28.2955H77.8082C77.7287 27.875 77.5393 27.5246 77.2401 27.2443C76.9446 26.9602 76.5488 26.8182 76.0526 26.8182C75.6321 26.8182 75.2628 26.9318 74.9446 27.1591C74.6264 27.3826 74.3783 27.7045 74.2003 28.125C74.026 28.5455 73.9389 29.0492 73.9389 29.6364C73.9389 30.2311 74.026 30.7424 74.2003 31.1705C74.3745 31.5947 74.6188 31.9223 74.9332 32.1534C75.2514 32.3807 75.6245 32.4943 76.0526 32.4943C76.3556 32.4943 76.6264 32.4375 76.8651 32.3239C77.1075 32.2064 77.3101 32.0379 77.473 31.8182C77.6359 31.5985 77.7476 31.3314 77.8082 31.017H79.7741C79.7249 31.6345 79.5431 32.1818 79.2287 32.6591C78.9143 33.1326 78.4863 33.5038 77.9446 33.7727C77.4029 34.0379 76.7666 34.1705 76.0355 34.1705ZM85.2699 34.1705C84.3987 34.1705 83.6506 33.9792 83.0256 33.5966C82.4044 33.214 81.9252 32.6856 81.5881 32.0114C81.2547 31.3333 81.0881 30.553 81.0881 29.6705C81.0881 28.7841 81.2585 28.0019 81.5994 27.3239C81.9403 26.642 82.4214 26.1117 83.0426 25.733C83.6676 25.3504 84.4063 25.1591 85.2585 25.1591C85.9669 25.1591 86.5938 25.2898 87.1392 25.5511C87.6884 25.8087 88.1259 26.1742 88.4517 26.6477C88.7775 27.1174 88.9631 27.6667 89.0085 28.2955H87.0426C86.9631 27.875 86.7737 27.5246 86.4744 27.2443C86.179 26.9602 85.7831 26.8182 85.2869 26.8182C84.8665 26.8182 84.4972 26.9318 84.179 27.1591C83.8608 27.3826 83.6127 27.7045 83.4347 28.125C83.2604 28.5455 83.1733 29.0492 83.1733 29.6364C83.1733 30.2311 83.2604 30.7424 83.4347 31.1705C83.6089 31.5947 83.8532 31.9223 84.1676 32.1534C84.4858 32.3807 84.8589 32.4943 85.2869 32.4943C85.59 32.4943 85.8608 32.4375 86.0994 32.3239C86.3419 32.2064 86.5445 32.0379 86.7074 31.8182C86.8703 31.5985 86.982 31.3314 87.0426 31.017H89.0085C88.9593 31.6345 88.7775 32.1818 88.4631 32.6591C88.1487 33.1326 87.7206 33.5038 87.179 33.7727C86.6373 34.0379 86.0009 34.1705 85.2699 34.1705ZM94.5043 34.1705C93.652 34.1705 92.9134 33.983 92.2884 33.608C91.6634 33.233 91.1785 32.7083 90.8338 32.0341C90.4929 31.3598 90.3224 30.572 90.3224 29.6705C90.3224 28.7689 90.4929 27.9792 90.8338 27.3011C91.1785 26.6231 91.6634 26.0966 92.2884 25.7216C92.9134 25.3466 93.652 25.1591 94.5043 25.1591C95.3565 25.1591 96.0952 25.3466 96.7202 25.7216C97.3452 26.0966 97.8281 26.6231 98.169 27.3011C98.5137 27.9792 98.6861 28.7689 98.6861 29.6705C98.6861 30.572 98.5137 31.3598 98.169 32.0341C97.8281 32.7083 97.3452 33.233 96.7202 33.608C96.0952 33.983 95.3565 34.1705 94.5043 34.1705ZM94.5156 32.5227C94.9777 32.5227 95.3641 32.3958 95.6747 32.142C95.9853 31.8845 96.2164 31.5398 96.3679 31.108C96.5232 30.6761 96.6009 30.1951 96.6009 29.6648C96.6009 29.1307 96.5232 28.6477 96.3679 28.2159C96.2164 27.7803 95.9853 27.4337 95.6747 27.1761C95.3641 26.9186 94.9777 26.7898 94.5156 26.7898C94.0421 26.7898 93.6482 26.9186 93.3338 27.1761C93.0232 27.4337 92.7902 27.7803 92.6349 28.2159C92.4834 28.6477 92.4077 29.1307 92.4077 29.6648C92.4077 30.1951 92.4834 30.6761 92.6349 31.108C92.7902 31.5398 93.0232 31.8845 93.3338 32.142C93.6482 32.3958 94.0421 32.5227 94.5156 32.5227ZM105.994 30.3295V25.2727H108.051V34H106.057V32.4489H105.966C105.769 32.9375 105.445 33.3371 104.994 33.6477C104.547 33.9583 103.996 34.1136 103.341 34.1136C102.769 34.1136 102.263 33.9867 101.824 33.733C101.388 33.4754 101.047 33.1023 100.801 32.6136C100.555 32.1212 100.432 31.5265 100.432 30.8295V25.2727H102.489V30.5114C102.489 31.0644 102.64 31.5038 102.943 31.8295C103.246 32.1553 103.644 32.3182 104.136 32.3182C104.439 32.3182 104.733 32.2443 105.017 32.0966C105.301 31.9489 105.534 31.7292 105.716 31.4375C105.902 31.142 105.994 30.7727 105.994 30.3295ZM112.223 28.8864V34H110.166V25.2727H112.132V26.7557H112.234C112.435 26.267 112.755 25.8788 113.195 25.5909C113.638 25.303 114.185 25.1591 114.837 25.1591C115.439 25.1591 115.964 25.2879 116.411 25.5455C116.861 25.803 117.21 26.1761 117.456 26.6648C117.706 27.1534 117.829 27.7462 117.825 28.4432V34H115.768V28.7614C115.768 28.178 115.617 27.7216 115.314 27.392C115.015 27.0625 114.6 26.8977 114.07 26.8977C113.71 26.8977 113.39 26.9773 113.109 27.1364C112.833 27.2917 112.615 27.517 112.456 27.8125C112.301 28.108 112.223 28.4659 112.223 28.8864ZM124.274 25.2727V26.8636H119.257V25.2727H124.274ZM120.496 23.1818H122.553V31.375C122.553 31.6515 122.594 31.8636 122.678 32.0114C122.765 32.1553 122.878 32.2538 123.018 32.3068C123.159 32.3598 123.314 32.3864 123.484 32.3864C123.613 32.3864 123.731 32.3769 123.837 32.358C123.946 32.339 124.03 32.322 124.087 32.3068L124.433 33.9148C124.323 33.9527 124.166 33.9943 123.962 34.0398C123.761 34.0852 123.515 34.1117 123.223 34.1193C122.708 34.1345 122.244 34.0568 121.831 33.8864C121.418 33.7121 121.09 33.4432 120.848 33.0795C120.609 32.7159 120.492 32.2614 120.496 31.7159V23.1818Z"
                        className="fill-current text-primary"
                    />
                    <path
                        d="M24.9702 90.7273V63.4545H26.7173V90.7273H24.9702ZM30.0092 72.1797C29.9098 71.2493 29.4908 70.5249 28.7521 70.0064C28.0206 69.4879 27.0689 69.2287 25.897 69.2287C25.0732 69.2287 24.3665 69.353 23.777 69.6016C23.1875 69.8501 22.7365 70.1875 22.424 70.6136C22.1115 71.0398 21.9517 71.5263 21.9446 72.0732C21.9446 72.5277 22.0476 72.9219 22.2536 73.2557C22.4666 73.5895 22.7543 73.8736 23.1165 74.108C23.4787 74.3352 23.88 74.527 24.3203 74.6832C24.7607 74.8395 25.2045 74.9709 25.652 75.0774L27.6974 75.5888C28.5213 75.7805 29.3132 76.0398 30.0732 76.3665C30.8402 76.6932 31.5256 77.1051 32.1293 77.6023C32.7401 78.0994 33.223 78.6996 33.5781 79.4027C33.9332 80.1058 34.1108 80.9297 34.1108 81.8743C34.1108 83.1527 33.7841 84.2784 33.1307 85.2514C32.4773 86.2173 31.5327 86.9737 30.2969 87.5206C29.0682 88.0604 27.5803 88.3303 25.8331 88.3303C24.1357 88.3303 22.6619 88.0675 21.4119 87.5419C20.169 87.0163 19.196 86.2493 18.4929 85.2408C17.7969 84.2322 17.4205 83.0036 17.3636 81.5547H21.2521C21.3089 82.3146 21.5433 82.9467 21.9553 83.451C22.3672 83.9553 22.9034 84.3317 23.5639 84.5803C24.2315 84.8288 24.9773 84.9531 25.8011 84.9531C26.6605 84.9531 27.4134 84.8253 28.0597 84.5696C28.7131 84.3068 29.2244 83.9446 29.5938 83.483C29.9631 83.0142 30.1513 82.4673 30.1584 81.8423C30.1513 81.2741 29.9844 80.8054 29.6577 80.4361C29.331 80.0597 28.8729 79.7472 28.2834 79.4986C27.701 79.2429 27.0192 79.0156 26.2379 78.8168L23.7557 78.1776C21.9588 77.7159 20.5384 77.0163 19.4943 76.0788C18.4574 75.1342 17.9389 73.8807 17.9389 72.3182C17.9389 71.0327 18.2869 69.907 18.983 68.9411C19.6861 67.9751 20.6413 67.2259 21.8487 66.6932C23.0561 66.1534 24.4233 65.8835 25.9503 65.8835C27.4986 65.8835 28.8551 66.1534 30.0199 66.6932C31.1918 67.2259 32.1115 67.968 32.7791 68.9197C33.4467 69.8643 33.7912 70.951 33.8125 72.1797H30.0092ZM37.4213 88V85.1449L44.9959 77.7195C45.7203 76.9879 46.324 76.3381 46.807 75.7699C47.29 75.2017 47.6522 74.6513 47.8936 74.1186C48.1351 73.5859 48.2559 73.0178 48.2559 72.4141C48.2559 71.7251 48.0996 71.1357 47.7871 70.6456C47.4746 70.1484 47.0449 69.7649 46.498 69.495C45.9512 69.2251 45.3297 69.0902 44.6337 69.0902C43.9164 69.0902 43.2878 69.2393 42.748 69.5376C42.2083 69.8288 41.7892 70.2443 41.4909 70.7841C41.1998 71.3239 41.0542 71.9666 41.0542 72.7124H37.2935C37.2935 71.3274 37.6096 70.1236 38.2417 69.1009C38.8738 68.0781 39.7438 67.2862 40.8517 66.7251C41.9668 66.1641 43.2452 65.8835 44.687 65.8835C46.15 65.8835 47.4355 66.157 48.5435 66.7038C49.6515 67.2507 50.5108 68 51.1216 68.9517C51.7395 69.9034 52.0485 70.9901 52.0485 72.2116C52.0485 73.0284 51.8922 73.831 51.5797 74.6193C51.2672 75.4077 50.7168 76.2812 49.9284 77.2401C49.1472 78.1989 48.0499 79.3601 46.6365 80.7237L42.8759 84.5483V84.6974H52.3787V88H37.4213ZM63.8098 88.2983C62.226 88.2983 60.8198 88.032 59.5911 87.4993C58.3695 86.9666 57.4107 86.2386 56.7147 85.3153C56.0257 84.3849 55.6848 83.3303 55.6919 82.1513C55.6848 81.2351 55.8837 80.3935 56.2885 79.6264C56.6934 78.8594 57.2402 78.2202 57.9292 77.7088C58.6252 77.1903 59.3993 76.8601 60.2516 76.718V76.5689C59.1294 76.3203 58.2203 75.7486 57.5243 74.8537C56.8354 73.9517 56.4945 72.9112 56.5016 71.7322C56.4945 70.6101 56.807 69.6087 57.4391 68.728C58.0712 67.8473 58.9377 67.1548 60.0385 66.6506C61.1394 66.1392 62.3965 65.8835 63.8098 65.8835C65.209 65.8835 66.4554 66.1392 67.5492 66.6506C68.65 67.1548 69.5165 67.8473 70.1486 68.728C70.7878 69.6087 71.1074 70.6101 71.1074 71.7322C71.1074 72.9112 70.7559 73.9517 70.0527 74.8537C69.3567 75.7486 68.4583 76.3203 67.3574 76.5689V76.718C68.2097 76.8601 68.9767 77.1903 69.6586 77.7088C70.3475 78.2202 70.8944 78.8594 71.2992 79.6264C71.7111 80.3935 71.9171 81.2351 71.9171 82.1513C71.9171 83.3303 71.5691 84.3849 70.873 85.3153C70.177 86.2386 69.2182 86.9666 67.9966 87.4993C66.7821 88.032 65.3865 88.2983 63.8098 88.2983ZM63.8098 85.2514C64.6266 85.2514 65.3368 85.1129 65.9405 84.8359C66.5442 84.5518 67.013 84.1541 67.3468 83.6428C67.6806 83.1314 67.851 82.5419 67.8581 81.8743C67.851 81.1783 67.6699 80.5639 67.3148 80.0312C66.9668 79.4915 66.4874 79.0689 65.8766 78.7635C65.2729 78.4581 64.584 78.3054 63.8098 78.3054C63.0286 78.3054 62.3326 78.4581 61.7218 78.7635C61.111 79.0689 60.628 79.4915 60.2729 80.0312C59.9249 80.5639 59.7544 81.1783 59.7615 81.8743C59.7544 82.5419 59.9178 83.1314 60.2516 83.6428C60.5854 84.147 61.0542 84.5412 61.6578 84.8253C62.2686 85.1094 62.986 85.2514 63.8098 85.2514ZM63.8098 75.3118C64.4775 75.3118 65.0669 75.1768 65.5783 74.907C66.0968 74.6371 66.5051 74.2607 66.8034 73.7777C67.1017 73.2947 67.2544 72.7372 67.2615 72.1051C67.2544 71.4801 67.1053 70.9332 66.8141 70.4645C66.5229 69.9886 66.1181 69.6229 65.5996 69.3672C65.0811 69.1044 64.4846 68.973 63.8098 68.973C63.1209 68.973 62.5137 69.1044 61.9881 69.3672C61.4696 69.6229 61.0648 69.9886 60.7736 70.4645C60.4895 70.9332 60.351 71.4801 60.3581 72.1051C60.351 72.7372 60.4931 73.2947 60.7843 73.7777C61.0826 74.2536 61.4909 74.63 62.0094 74.907C62.535 75.1768 63.1351 75.3118 63.8098 75.3118ZM83.1751 88.2983C81.5913 88.2983 80.185 88.032 78.9563 87.4993C77.7347 86.9666 76.7759 86.2386 76.0799 85.3153C75.391 84.3849 75.0501 83.3303 75.0572 82.1513C75.0501 81.2351 75.2489 80.3935 75.6538 79.6264C76.0586 78.8594 76.6055 78.2202 77.2944 77.7088C77.9904 77.1903 78.7646 76.8601 79.6168 76.718V76.5689C78.4947 76.3203 77.5856 75.7486 76.8896 74.8537C76.2006 73.9517 75.8597 72.9112 75.8668 71.7322C75.8597 70.6101 76.1722 69.6087 76.8043 68.728C77.4364 67.8473 78.3029 67.1548 79.4038 66.6506C80.5046 66.1392 81.7617 65.8835 83.1751 65.8835C84.5742 65.8835 85.8207 66.1392 86.9144 66.6506C88.0153 67.1548 88.8817 67.8473 89.5139 68.728C90.1531 69.6087 90.4727 70.6101 90.4727 71.7322C90.4727 72.9112 90.1211 73.9517 89.418 74.8537C88.7219 75.7486 87.8235 76.3203 86.7227 76.5689V76.718C87.5749 76.8601 88.342 77.1903 89.0238 77.7088C89.7127 78.2202 90.2596 78.8594 90.6644 79.6264C91.0763 80.3935 91.2823 81.2351 91.2823 82.1513C91.2823 83.3303 90.9343 84.3849 90.2383 85.3153C89.5423 86.2386 88.5835 86.9666 87.3619 87.4993C86.1474 88.032 84.7518 88.2983 83.1751 88.2983ZM83.1751 85.2514C83.9918 85.2514 84.7021 85.1129 85.3058 84.8359C85.9094 84.5518 86.3782 84.1541 86.712 83.6428C87.0458 83.1314 87.2163 82.5419 87.2234 81.8743C87.2163 81.1783 87.0352 80.5639 86.68 80.0312C86.332 79.4915 85.8526 79.0689 85.2418 78.7635C84.6381 78.4581 83.9492 78.3054 83.1751 78.3054C82.3938 78.3054 81.6978 78.4581 81.087 78.7635C80.4762 79.0689 79.9933 79.4915 79.6381 80.0312C79.2901 80.5639 79.1197 81.1783 79.1268 81.8743C79.1197 82.5419 79.283 83.1314 79.6168 83.6428C79.9506 84.147 80.4194 84.5412 81.0231 84.8253C81.6339 85.1094 82.3512 85.2514 83.1751 85.2514ZM83.1751 75.3118C83.8427 75.3118 84.4322 75.1768 84.9435 74.907C85.462 74.6371 85.8704 74.2607 86.1687 73.7777C86.467 73.2947 86.6197 72.7372 86.6268 72.1051C86.6197 71.4801 86.4705 70.9332 86.1793 70.4645C85.8881 69.9886 85.4833 69.6229 84.9648 69.3672C84.4464 69.1044 83.8498 68.973 83.1751 68.973C82.4862 68.973 81.8789 69.1044 81.3533 69.3672C80.8349 69.6229 80.43 69.9886 80.1388 70.4645C79.8548 70.9332 79.7163 71.4801 79.7234 72.1051C79.7163 72.7372 79.8583 73.2947 80.1495 73.7777C80.4478 74.2536 80.8562 74.63 81.3746 74.907C81.9002 75.1768 82.5004 75.3118 83.1751 75.3118ZM98.3429 82.8651L98.3322 78.2095H98.9501L104.831 71.6364H109.337L102.104 79.6903H101.305L98.3429 82.8651ZM94.8272 88V66.1818H98.6838V88H94.8272ZM105.097 88L99.7704 80.5533L102.37 77.8366L109.71 88H105.097Z"
                        className="fill-current text-primary"
                    />
                    <g clipPath="url(#clip0_17046_12382)">
                        <path
                            d="M34.3327 117.833L27.7755 124.391C27.4455 124.721 27.2805 124.886 27.0902 124.947C26.9228 125.002 26.7425 125.002 26.5752 124.947C26.3849 124.886 26.2199 124.721 25.8899 124.391L23.6088 122.11C23.2788 121.78 23.1138 121.614 22.9235 121.553C22.7562 121.498 22.5759 121.498 22.4085 121.553C22.2182 121.614 22.0532 121.78 21.7232 122.11L17.666 126.167M34.3327 117.833H28.4993M34.3327 117.833V123.667"
                            className="stroke-fg-success-secondary"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </g>
                    <path
                        d="M41.371 127V125.886L44.8163 122.317C45.1842 121.929 45.4875 121.589 45.7261 121.298C45.9681 121.003 46.1487 120.723 46.268 120.457C46.3873 120.192 46.447 119.911 46.447 119.612C46.447 119.274 46.3675 118.982 46.2084 118.737C46.0493 118.489 45.8322 118.298 45.5571 118.165C45.282 118.03 44.9721 117.962 44.6274 117.962C44.2628 117.962 43.9446 118.036 43.6729 118.185C43.4011 118.335 43.1923 118.545 43.0464 118.817C42.9006 119.089 42.8277 119.407 42.8277 119.771H41.3611C41.3611 119.152 41.5036 118.61 41.7886 118.146C42.0737 117.682 42.4648 117.322 42.9619 117.067C43.4591 116.808 44.0242 116.679 44.6572 116.679C45.2969 116.679 45.8604 116.807 46.3476 117.062C46.8381 117.314 47.2209 117.658 47.496 118.096C47.7711 118.53 47.9086 119.021 47.9086 119.567C47.9086 119.945 47.8374 120.315 47.6949 120.676C47.5557 121.037 47.3121 121.44 46.964 121.884C46.616 122.325 46.1321 122.86 45.5123 123.49L43.4889 125.608V125.683H48.0727V127H41.371ZM53.5017 127.169C52.7162 127.166 52.045 126.959 51.4882 126.548C50.9314 126.137 50.5055 125.538 50.2105 124.753C49.9155 123.967 49.768 123.021 49.768 121.914C49.768 120.81 49.9155 119.867 50.2105 119.085C50.5088 118.303 50.9363 117.706 51.4932 117.295C52.0533 116.884 52.7228 116.679 53.5017 116.679C54.2806 116.679 54.9484 116.886 55.5052 117.3C56.0621 117.711 56.488 118.308 56.7829 119.09C57.0812 119.869 57.2304 120.81 57.2304 121.914C57.2304 123.024 57.0829 123.972 56.7879 124.758C56.4929 125.54 56.067 126.138 55.5102 126.553C54.9534 126.964 54.2839 127.169 53.5017 127.169ZM53.5017 125.842C54.1911 125.842 54.7297 125.505 55.1175 124.832C55.5086 124.16 55.7041 123.187 55.7041 121.914C55.7041 121.069 55.6146 120.355 55.4356 119.771C55.26 119.185 55.0064 118.741 54.675 118.439C54.3469 118.134 53.9558 117.982 53.5017 117.982C52.8156 117.982 52.277 118.32 51.8859 118.996C51.4948 119.672 51.2976 120.645 51.2943 121.914C51.2943 122.763 51.3821 123.48 51.5578 124.067C51.7368 124.65 51.9903 125.093 52.3184 125.394C52.6466 125.692 53.041 125.842 53.5017 125.842ZM64.3087 125.091V124.554C64.3087 124.17 64.3882 123.818 64.5473 123.5C64.7097 123.179 64.945 122.922 65.2533 122.729C65.5648 122.534 65.941 122.436 66.3818 122.436C66.8326 122.436 67.2104 122.532 67.5154 122.724C67.8203 122.917 68.0506 123.174 68.2064 123.495C68.3655 123.817 68.445 124.17 68.445 124.554V125.091C68.445 125.475 68.3655 125.828 68.2064 126.15C68.0473 126.468 67.8137 126.725 67.5054 126.92C67.2005 127.113 66.826 127.209 66.3818 127.209C65.9344 127.209 65.5566 127.113 65.2483 126.92C64.9401 126.725 64.7064 126.468 64.5473 126.15C64.3882 125.828 64.3087 125.475 64.3087 125.091ZM65.4671 124.554V125.091C65.4671 125.376 65.535 125.634 65.6709 125.866C65.8068 126.098 66.0438 126.214 66.3818 126.214C66.7166 126.214 66.9503 126.098 67.0828 125.866C67.2154 125.634 67.2817 125.376 67.2817 125.091V124.554C67.2817 124.269 67.2171 124.01 67.0878 123.778C66.9619 123.546 66.7265 123.43 66.3818 123.43C66.0504 123.43 65.8151 123.546 65.6759 123.778C65.5367 124.01 65.4671 124.269 65.4671 124.554ZM59.1879 119.264V118.727C59.1879 118.343 59.2675 117.99 59.4266 117.668C59.589 117.347 59.8243 117.09 60.1325 116.898C60.4441 116.705 60.8203 116.609 61.2611 116.609C61.7119 116.609 62.0897 116.705 62.3946 116.898C62.6995 117.09 62.9299 117.347 63.0857 117.668C63.2414 117.99 63.3193 118.343 63.3193 118.727V119.264C63.3193 119.649 63.2398 120.002 63.0807 120.323C62.9249 120.641 62.6929 120.898 62.3847 121.094C62.0798 121.286 61.7052 121.382 61.2611 121.382C60.8103 121.382 60.4308 121.286 60.1226 121.094C59.8177 120.898 59.5857 120.641 59.4266 120.323C59.2675 120.002 59.1879 119.649 59.1879 119.264ZM60.3513 118.727V119.264C60.3513 119.549 60.4176 119.808 60.5502 120.04C60.6861 120.272 60.923 120.388 61.2611 120.388C61.5925 120.388 61.8245 120.272 61.9571 120.04C62.093 119.808 62.161 119.549 62.161 119.264V118.727C62.161 118.442 62.0963 118.184 61.9671 117.952C61.8378 117.72 61.6025 117.604 61.2611 117.604C60.9297 117.604 60.6943 117.72 60.5551 117.952C60.4192 118.184 60.3513 118.442 60.3513 118.727ZM59.6602 127L66.6602 116.818H67.8485L60.8485 127H59.6602Z"
                        className="fill-current text-success-primary"
                    />
                    <path
                        d="M85.532 119.364L82.7628 127H81.1719L78.3977 119.364H79.9936L81.9276 125.24H82.0071L83.9361 119.364H85.532ZM92.6513 121.228L91.304 121.467C91.2476 121.294 91.1581 121.13 91.0355 120.974C90.9162 120.819 90.7538 120.691 90.5483 120.592C90.3428 120.492 90.0859 120.442 89.7777 120.442C89.3568 120.442 89.0054 120.537 88.7237 120.726C88.442 120.911 88.3011 121.152 88.3011 121.447C88.3011 121.702 88.3956 121.907 88.5845 122.063C88.7734 122.219 89.0784 122.347 89.4993 122.446L90.7124 122.724C91.415 122.887 91.9387 123.137 92.2834 123.475C92.6281 123.813 92.8004 124.252 92.8004 124.793C92.8004 125.25 92.6679 125.658 92.4027 126.016C92.1409 126.37 91.7746 126.649 91.304 126.851C90.8366 127.053 90.2947 127.154 89.6783 127.154C88.8232 127.154 88.1255 126.972 87.5852 126.607C87.045 126.239 86.7135 125.717 86.5909 125.041L88.0277 124.822C88.1172 125.197 88.3011 125.48 88.5795 125.673C88.858 125.862 89.2209 125.956 89.6683 125.956C90.1555 125.956 90.545 125.855 90.8366 125.653C91.1283 125.447 91.2741 125.197 91.2741 124.902C91.2741 124.663 91.1847 124.463 91.0057 124.3C90.83 124.138 90.5599 124.015 90.1953 123.933L88.9027 123.649C88.1901 123.487 87.6631 123.228 87.3217 122.874C86.9837 122.519 86.8146 122.07 86.8146 121.526C86.8146 121.076 86.9406 120.681 87.1925 120.343C87.4444 120.005 87.7924 119.741 88.2365 119.553C88.6806 119.36 89.1894 119.264 89.7628 119.264C90.5881 119.264 91.2377 119.443 91.7116 119.801C92.1856 120.156 92.4988 120.631 92.6513 121.228ZM99.6264 116.818V127H98.1399V116.818H99.6264ZM103.849 127.169C103.365 127.169 102.927 127.08 102.536 126.901C102.145 126.718 101.835 126.455 101.606 126.11C101.381 125.765 101.268 125.343 101.268 124.842C101.268 124.411 101.351 124.057 101.517 123.778C101.683 123.5 101.906 123.28 102.188 123.117C102.47 122.955 102.785 122.832 103.133 122.749C103.481 122.666 103.835 122.603 104.197 122.56C104.654 122.507 105.025 122.464 105.31 122.431C105.595 122.395 105.802 122.337 105.932 122.257C106.061 122.178 106.126 122.048 106.126 121.869V121.835C106.126 121.4 106.003 121.064 105.758 120.825C105.516 120.587 105.154 120.467 104.674 120.467C104.173 120.467 103.779 120.578 103.491 120.8C103.206 121.019 103.008 121.263 102.899 121.531L101.502 121.213C101.668 120.749 101.91 120.375 102.228 120.089C102.549 119.801 102.919 119.592 103.336 119.463C103.754 119.33 104.193 119.264 104.654 119.264C104.959 119.264 105.282 119.301 105.623 119.374C105.968 119.443 106.29 119.572 106.588 119.761C106.89 119.95 107.136 120.22 107.329 120.572C107.521 120.92 107.617 121.372 107.617 121.929V127H106.165V125.956H106.106C106.01 126.148 105.865 126.337 105.673 126.523C105.481 126.708 105.234 126.862 104.932 126.985C104.631 127.108 104.269 127.169 103.849 127.169ZM104.172 125.976C104.583 125.976 104.934 125.895 105.226 125.732C105.521 125.57 105.744 125.358 105.897 125.096C106.053 124.831 106.131 124.547 106.131 124.246V123.261C106.077 123.314 105.975 123.364 105.822 123.411C105.673 123.454 105.502 123.492 105.31 123.525C105.118 123.555 104.931 123.583 104.748 123.609C104.566 123.633 104.414 123.652 104.291 123.669C104.003 123.705 103.739 123.767 103.501 123.853C103.265 123.939 103.076 124.063 102.934 124.226C102.795 124.385 102.725 124.597 102.725 124.862C102.725 125.23 102.861 125.509 103.133 125.697C103.404 125.883 103.751 125.976 104.172 125.976ZM115.319 121.228L113.972 121.467C113.916 121.294 113.826 121.13 113.703 120.974C113.584 120.819 113.422 120.691 113.216 120.592C113.011 120.492 112.754 120.442 112.446 120.442C112.025 120.442 111.673 120.537 111.392 120.726C111.11 120.911 110.969 121.152 110.969 121.447C110.969 121.702 111.064 121.907 111.252 122.063C111.441 122.219 111.746 122.347 112.167 122.446L113.38 122.724C114.083 122.887 114.607 123.137 114.951 123.475C115.296 123.813 115.468 124.252 115.468 124.793C115.468 125.25 115.336 125.658 115.071 126.016C114.809 126.37 114.443 126.649 113.972 126.851C113.505 127.053 112.963 127.154 112.346 127.154C111.491 127.154 110.793 126.972 110.253 126.607C109.713 126.239 109.382 125.717 109.259 125.041L110.696 124.822C110.785 125.197 110.969 125.48 111.248 125.673C111.526 125.862 111.889 125.956 112.336 125.956C112.824 125.956 113.213 125.855 113.505 125.653C113.796 125.447 113.942 125.197 113.942 124.902C113.942 124.663 113.853 124.463 113.674 124.3C113.498 124.138 113.228 124.015 112.863 123.933L111.571 123.649C110.858 123.487 110.331 123.228 109.99 122.874C109.652 122.519 109.483 122.07 109.483 121.526C109.483 121.076 109.609 120.681 109.86 120.343C110.112 120.005 110.46 119.741 110.904 119.553C111.349 119.36 111.857 119.264 112.431 119.264C113.256 119.264 113.906 119.443 114.38 119.801C114.854 120.156 115.167 120.631 115.319 121.228ZM120.667 119.364V120.557H116.496V119.364H120.667ZM117.615 117.534H119.101V124.758C119.101 125.046 119.144 125.263 119.231 125.409C119.317 125.552 119.428 125.649 119.564 125.702C119.703 125.752 119.854 125.777 120.016 125.777C120.135 125.777 120.24 125.769 120.329 125.752C120.419 125.736 120.488 125.722 120.538 125.712L120.807 126.94C120.72 126.973 120.598 127.007 120.439 127.04C120.28 127.076 120.081 127.096 119.842 127.099C119.451 127.106 119.086 127.036 118.748 126.891C118.41 126.745 118.137 126.519 117.928 126.214C117.719 125.91 117.615 125.527 117.615 125.066V117.534ZM126.017 127V119.364H127.444V120.607H127.538C127.697 120.186 127.957 119.857 128.319 119.622C128.68 119.384 129.113 119.264 129.616 119.264C130.127 119.264 130.554 119.384 130.899 119.622C131.247 119.861 131.504 120.189 131.67 120.607H131.749C131.931 120.199 132.221 119.874 132.619 119.632C133.017 119.387 133.491 119.264 134.041 119.264C134.734 119.264 135.299 119.481 135.736 119.915C136.177 120.35 136.398 121.004 136.398 121.879V127H134.911V122.018C134.911 121.501 134.77 121.127 134.488 120.895C134.207 120.663 133.87 120.547 133.479 120.547C132.995 120.547 132.619 120.696 132.351 120.994C132.082 121.289 131.948 121.669 131.948 122.133V127H130.466V121.924C130.466 121.51 130.337 121.177 130.079 120.925C129.82 120.673 129.484 120.547 129.069 120.547C128.788 120.547 128.528 120.621 128.289 120.771C128.054 120.916 127.863 121.12 127.717 121.382C127.575 121.644 127.503 121.947 127.503 122.292V127H126.017ZM141.607 127.154C140.891 127.154 140.266 126.99 139.732 126.662C139.199 126.334 138.784 125.875 138.489 125.285C138.194 124.695 138.047 124.005 138.047 123.217C138.047 122.424 138.194 121.732 138.489 121.138C138.784 120.545 139.199 120.085 139.732 119.756C140.266 119.428 140.891 119.264 141.607 119.264C142.322 119.264 142.947 119.428 143.481 119.756C144.014 120.085 144.429 120.545 144.724 121.138C145.019 121.732 145.166 122.424 145.166 123.217C145.166 124.005 145.019 124.695 144.724 125.285C144.429 125.875 144.014 126.334 143.481 126.662C142.947 126.99 142.322 127.154 141.607 127.154ZM141.612 125.906C142.076 125.906 142.46 125.784 142.765 125.538C143.07 125.293 143.295 124.967 143.441 124.559C143.59 124.151 143.665 123.702 143.665 123.212C143.665 122.724 143.59 122.277 143.441 121.869C143.295 121.458 143.07 121.129 142.765 120.88C142.46 120.631 142.076 120.507 141.612 120.507C141.144 120.507 140.756 120.631 140.448 120.88C140.143 121.129 139.916 121.458 139.767 121.869C139.621 122.277 139.548 122.724 139.548 123.212C139.548 123.702 139.621 124.151 139.767 124.559C139.916 124.967 140.143 125.293 140.448 125.538C140.756 125.784 141.144 125.906 141.612 125.906ZM148.312 122.466V127H146.825V119.364H148.252V120.607H148.347C148.522 120.202 148.798 119.877 149.172 119.632C149.55 119.387 150.026 119.264 150.599 119.264C151.119 119.264 151.575 119.374 151.966 119.592C152.357 119.808 152.66 120.129 152.876 120.557C153.091 120.984 153.199 121.513 153.199 122.143V127H151.713V122.322C151.713 121.768 151.568 121.336 151.28 121.024C150.992 120.709 150.596 120.552 150.092 120.552C149.747 120.552 149.441 120.626 149.172 120.776C148.907 120.925 148.696 121.143 148.541 121.432C148.388 121.717 148.312 122.062 148.312 122.466ZM158.757 119.364V120.557H154.586V119.364H158.757ZM155.705 117.534H157.191V124.758C157.191 125.046 157.234 125.263 157.32 125.409C157.407 125.552 157.518 125.649 157.654 125.702C157.793 125.752 157.944 125.777 158.106 125.777C158.225 125.777 158.33 125.769 158.419 125.752C158.509 125.736 158.578 125.722 158.628 125.712L158.896 126.94C158.81 126.973 158.688 127.007 158.529 127.04C158.369 127.076 158.171 127.096 157.932 127.099C157.541 127.106 157.176 127.036 156.838 126.891C156.5 126.745 156.227 126.519 156.018 126.214C155.809 125.91 155.705 125.527 155.705 125.066V117.534ZM162.052 122.466V127H160.566V116.818H162.032V120.607H162.127C162.306 120.196 162.579 119.869 162.947 119.627C163.315 119.385 163.796 119.264 164.389 119.264C164.913 119.264 165.37 119.372 165.761 119.587C166.155 119.803 166.46 120.124 166.676 120.552C166.895 120.976 167.004 121.506 167.004 122.143V127H165.517V122.322C165.517 121.762 165.373 121.327 165.085 121.019C164.797 120.708 164.395 120.552 163.882 120.552C163.53 120.552 163.216 120.626 162.937 120.776C162.662 120.925 162.445 121.143 162.286 121.432C162.13 121.717 162.052 122.062 162.052 122.466Z"
                        className="fill-current text-tertiary"
                    />
                    <path
                        d="M264 92C264 114.091 246.091 132 224 132C201.909 132 184 114.091 184 92C184 69.9086 201.909 52 224 52C246.091 52 264 69.9086 264 92ZM194 92C194 108.569 207.431 122 224 122C240.569 122 254 108.569 254 92C254 75.4315 240.569 62 224 62C207.431 62 194 75.4315 194 92Z"
                        className="fill-utility-gray-200"
                    />
                    <path
                        d="M224 52C232.447 52 240.678 54.6742 247.511 59.6393C254.345 64.6044 259.432 71.6056 262.042 79.6393L252.532 82.7295C250.574 76.7042 246.759 71.4533 241.634 67.7295C236.508 64.0056 230.335 62 224 62L224 52Z"
                        className="fill-utility-brand-600"
                    />
                    <path
                        d="M262.042 79.6393C264.322 86.6552 264.617 94.1647 262.895 101.338C261.173 108.511 257.501 115.068 252.284 120.284C247.068 125.501 240.511 129.173 233.338 130.895C226.165 132.617 218.655 132.322 211.639 130.042L214.73 120.532C219.991 122.241 225.624 122.463 231.003 121.171C236.383 119.88 241.301 117.125 245.213 113.213C249.125 109.301 251.88 104.383 253.171 99.0034C254.463 93.6236 254.241 87.9914 252.532 82.7295L262.042 79.6393Z"
                        className="fill-utility-brand-500"
                    />
                    <path
                        d="M211.639 130.042C203.606 127.432 196.604 122.345 191.639 115.511L199.729 109.634C203.453 114.759 208.704 118.574 214.729 120.532L211.639 130.042Z"
                        className="fill-utility-brand-400"
                    />
                    <path
                        d="M191.639 115.511C185.659 107.281 183.04 97.0803 184.315 86.9867L194.237 88.24C193.28 95.8102 195.244 103.46 199.729 109.634L191.639 115.511Z"
                        className="fill-utility-brand-300"
                    />
                    <path
                        d="M184.298 87.1252C185.223 79.5913 188.273 72.4762 193.091 66.6108C197.909 60.7454 204.296 56.3719 211.507 54.0011L214.63 63.5008C209.222 65.2789 204.431 68.559 200.818 72.9581C197.205 77.3571 194.917 82.6935 194.224 88.3439L184.298 87.1252Z"
                        className="fill-utility-brand-200"
                    />
                    <path
                        d="M211.308 54.067C215.488 52.6683 219.871 51.9702 224.279 52.001L224.209 62.0007C220.903 61.9776 217.616 62.5012 214.481 63.5503L211.308 54.067Z"
                        className="fill-utility-gray-200"
                    />
                    <path
                        d="M253.999 26.8333C254.46 26.8333 254.833 26.4602 254.833 26C254.833 25.5397 254.46 25.1666 253.999 25.1666C253.539 25.1666 253.166 25.5397 253.166 26C253.166 26.4602 253.539 26.8333 253.999 26.8333Z"
                        className="stroke-fg-quaternary"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M253.999 21C254.46 21 254.833 20.6269 254.833 20.1666C254.833 19.7064 254.46 19.3333 253.999 19.3333C253.539 19.3333 253.166 19.7064 253.166 20.1666C253.166 20.6269 253.539 21 253.999 21Z"
                        className="stroke-fg-quaternary"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M253.999 32.6666C254.46 32.6666 254.833 32.2935 254.833 31.8333C254.833 31.3731 254.46 31 253.999 31C253.539 31 253.166 31.3731 253.166 31.8333C253.166 32.2935 253.539 32.6666 253.999 32.6666Z"
                        className="stroke-fg-quaternary"
                        strokeWidth="1.66667"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
                <defs>
                    <filter id="filter0_b_17046_12382" x="-16" y="-16" width="312" height="180" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feGaussianBlur in="BackgroundImageFix" stdDeviation="8" />
                        <feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_17046_12382" />
                        <feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_17046_12382" result="shape" />
                    </filter>
                    <clipPath id="clip0_17046_12382">
                        <rect width="20" height="20" fill="white" transform="translate(16 112)" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    );
};

export const GeometricShapes01Desktop = () => (
    <svg preserveAspectRatio="xMidYMid slice" className="hidden size-full lg:block" viewBox="0 0 768 960" fill="none">
        <path
            d="M576 672C576 725.019 533.019 768 480 768C426.981 768 384 725.019 384 672C384 618.981 426.981 576 480 576C533.019 576 576 618.981 576 672Z"
            fill="currentColor"
            className="text-utility-brand-800"
        />
        <path
            d="M384 960L384 912C463.529 912 528 847.529 528 768L576 768C576 874.039 490.039 960 384 960Z"
            fill="currentColor"
            className="text-utility-brand-700"
        />
        <path d="M768 384C714.981 384 672 341.019 672 288H768V384Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M768 192C768 245.019 725.019 288 672 288L672 192L768 192Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M576 192C629.019 192 672 234.981 672 288L576 288L576 192Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M576 384C576 330.981 618.981 288 672 288L672 384L576 384Z" fill="currentColor" className="text-utility-brand-300" />
        <path
            d="M676.683 738.299C673.643 747.651 672 757.634 672 768C672 778.366 673.643 788.349 676.683 797.701L676.683 738.299Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M686.049 818.026C684.347 815.244 682.783 812.369 681.366 809.41L681.366 726.59C682.783 723.631 684.347 720.755 686.049 717.974L686.049 818.026Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M695.415 830.83C693.78 828.943 692.217 826.992 690.732 824.981L690.732 711.019C692.217 709.008 693.78 707.056 695.415 705.17L695.415 830.83Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M704.781 840.246C703.171 838.837 701.609 837.375 700.098 835.862L700.098 700.138C701.609 698.625 703.171 697.163 704.78 695.754L704.781 840.246Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M714.146 847.483C712.55 846.4 710.989 845.27 709.463 844.094L709.463 691.905C710.989 690.73 712.55 689.6 714.146 688.517L714.146 847.483Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M723.512 853.092C721.925 852.26 720.363 851.385 718.829 850.469L718.829 685.531C720.363 684.615 721.925 683.74 723.512 682.908L723.512 853.092Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M732.878 857.372C731.296 856.75 729.735 856.087 728.195 855.385L728.195 680.615C729.735 679.913 731.296 679.25 732.878 678.628L732.878 857.372Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M742.244 860.506C740.666 860.067 739.105 859.59 737.561 859.074L737.561 676.926C739.105 676.41 740.666 675.933 742.244 675.494L742.244 860.506Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M751.61 862.606C750.035 862.335 748.474 862.026 746.927 861.68L746.927 674.32C748.474 673.974 750.035 673.664 751.61 673.394L751.61 862.606Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M760.976 863.747C759.404 863.633 757.843 863.482 756.293 863.293L756.293 672.707C757.843 672.518 759.404 672.367 760.976 672.253L760.976 863.747Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M768 863.972C766.44 864.009 767.219 864.009 765.659 863.972L765.659 672.028C767.215 671.991 766.444 671.991 768 672.028L768 863.972Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M768 576C661.961 576 576 661.961 576 768C576 874.039 661.961 960 768 960L768 576ZM768 624C688.471 624 624 688.471 624 768C624 847.529 688.471 912 768 912L768 624Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path d="M768 384H763.317V576H768V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M758.634 384H753.951V576H758.634V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M749.268 384H744.585V576H749.268V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M739.902 384H735.219V576H739.902V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M730.537 384H725.854V576H730.537V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M721.171 384H716.488V576H721.171V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M711.805 384H707.122V576H711.805V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M702.439 384H697.756V576H702.439V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M693.073 384H688.39V576H693.073V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M683.707 384H679.024V576H683.707V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M674.341 384H669.659V576H674.341V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M664.976 384H660.293V576H664.976V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M655.61 384H650.927V576H655.61V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M646.244 384H641.561V576H646.244V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M636.878 384H632.195V576H636.878V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M627.512 384H622.829V576H627.512V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M618.146 384H613.463V576H618.146V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M608.78 384H604.098V576H608.78V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M599.415 384H594.732V576H599.415V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M590.049 384H585.366V576H590.049V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M580.683 384H576V576H580.683V384Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M722.4 432H626.4V528H722.4V432Z" fill="currentColor" className="text-utility-brand-800" />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M196.683 66.2986C193.643 75.6512 192 85.6337 192 96C192 106.366 193.643 116.349 196.683 125.701V66.2986ZM206.049 146.026C204.347 143.245 202.783 140.369 201.366 137.41V54.5899C202.783 51.6307 204.347 48.7555 206.049 45.9736V146.026ZM215.415 158.83C213.78 156.943 212.217 154.992 210.732 152.981V39.0192C212.217 37.0079 213.78 35.0565 215.415 33.1696V158.83ZM224.78 168.246C223.171 166.837 221.609 165.375 220.098 163.862V28.1379C221.609 26.6254 223.171 25.163 224.78 23.7536V168.246ZM234.146 175.483C232.55 174.4 230.989 173.27 229.463 172.095V19.9054C230.989 18.7303 232.55 17.6001 234.146 16.5166V175.483ZM243.512 181.092C241.925 180.26 240.363 179.385 238.829 178.469V13.5314C240.363 12.615 241.925 11.7401 243.512 10.9083V181.092ZM252.878 185.372C251.296 184.75 249.735 184.087 248.195 183.385V8.61539C249.735 7.91295 251.296 7.25 252.878 6.62784V185.372ZM262.244 188.506C260.666 188.067 259.105 187.59 257.561 187.074V4.92602C259.105 4.41026 260.666 3.93265 262.244 3.49432V188.506ZM271.61 190.606C270.035 190.336 268.474 190.026 266.927 189.68V2.32019C268.474 1.97366 270.035 1.66447 271.61 1.39364V190.606ZM280.976 191.747C279.404 191.633 277.843 191.482 276.293 191.293V0.706684C277.843 0.518245 279.404 0.366739 280.976 0.253074V191.747ZM290.341 191.972C289.563 191.991 288.783 192 288 192C287.217 192 286.437 191.991 285.659 191.972V0.0279955C286.437 0.00936716 287.217 0 288 0C288.783 0 289.563 0.00936716 290.341 0.0279955V191.972ZM299.707 191.293C298.157 191.482 296.596 191.633 295.024 191.747V0.253074C296.596 0.366738 298.157 0.518244 299.707 0.706683V191.293ZM309.073 189.68C307.526 190.026 305.965 190.336 304.39 190.606V1.39364C305.965 1.66447 307.526 1.97366 309.073 2.32019V189.68ZM318.439 187.074C316.895 187.59 315.334 188.067 313.756 188.506V3.49431C315.334 3.93265 316.895 4.41025 318.439 4.92602V187.074ZM327.805 183.385C326.265 184.087 324.704 184.75 323.122 185.372V6.62783C324.704 7.25 326.265 7.91295 327.805 8.61539V183.385ZM337.171 178.469C335.637 179.385 334.075 180.26 332.488 181.092V10.9083C334.075 11.7401 335.637 12.615 337.171 13.5314V178.469ZM346.537 172.095C345.011 173.27 343.45 174.4 341.854 175.483V16.5166C343.45 17.6001 345.011 18.7303 346.537 19.9055V172.095ZM355.902 163.862C354.391 165.375 352.829 166.837 351.219 168.246V23.7536C352.829 25.163 354.391 26.6254 355.902 28.1379V163.862ZM365.268 152.981C363.783 154.992 362.22 156.943 360.585 158.83V33.1696C362.22 35.0565 363.783 37.0079 365.268 39.0192V152.981ZM374.634 137.41C373.217 140.369 371.653 143.245 369.951 146.026V45.9736C371.653 48.7554 373.217 51.6307 374.634 54.5898V137.41ZM384 96C384 106.366 382.357 116.349 379.317 125.701V66.2986C382.357 75.6512 384 85.6337 384 96Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path d="M384 96C384 149.019 341.019 192 288 192V0C341.019 0 384 42.9807 384 96Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            d="M0.000488281 0C53.0198 0 96.0005 42.9807 96.0005 96C96.0005 42.9807 138.981 0 192 0V96C192 149.019 149.02 192 96.0005 192C42.9811 192 0.000488281 149.019 0.000488281 96V0Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path d="M192 288C192 341.019 149.019 384 96 384C42.9807 384 0 341.019 0 288H192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M0.000204282 192H4.68313V288L0 288L0.000204282 192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M9.36606 192H14.049V288H9.36606V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M18.7319 192H23.4148V288H18.7319V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M28.0978 192H32.7807V288H28.0978V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M37.4636 192H42.1465V288H37.4636V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M46.8295 192H51.5124V288H46.8295V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M56.1953 192H60.8782V288H56.1953V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M65.5612 192H70.2441V288H65.5612V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M74.927 192H79.6099V288H74.927V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M84.2929 192H88.9758V288H84.2929V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M93.6587 192H98.3417V288H93.6587V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M103.025 192H107.708V288H103.025V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M112.39 192H117.073V288H112.39V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M121.756 192H126.439V288H121.756V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M131.122 192H135.805V288H131.122V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M140.488 192H145.171V288H140.488V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M149.854 192H154.537V288H149.854V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M159.22 192H163.903V288H159.22V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M168.586 192H173.268V288H168.586V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M177.951 192H182.634V288H177.951V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M187.317 192H192L192 288L187.317 288V192Z" fill="currentColor" className="text-utility-brand-800" />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M480 192C533.019 192 576 149.019 576 96C576 42.9807 533.019 0 480 0C426.981 0 384 42.9807 384 96C384 149.019 426.981 192 480 192ZM480 144C506.51 144 528 122.51 528 96C528 69.4903 506.51 48 480 48C453.49 48 432 69.4903 432 96C432 122.51 453.49 144 480 144Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M435.512 77.9431C433.247 83.5171 432 89.6129 432 96C432 102.387 433.247 108.483 435.512 114.057V77.9431Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M444.878 128.718C443.169 126.885 441.603 124.917 440.195 122.833V69.1665C441.603 67.0827 443.169 65.1154 444.878 63.282V128.718Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M454.244 136.512C452.613 135.473 451.05 134.338 449.561 133.116V58.884C451.05 57.6616 452.613 56.527 454.244 55.4882V136.512Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M463.61 141.129C462.007 140.547 460.445 139.882 458.927 139.139V52.8611C460.445 52.1183 462.007 51.4533 463.61 50.8711V141.129Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M472.976 143.49C471.388 143.257 469.826 142.946 468.293 142.562V49.4379C469.826 49.0536 471.388 48.7431 472.976 48.5103V143.49Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M482.341 143.944C481.566 143.981 480.785 144 480 144C479.215 144 478.434 143.981 477.658 143.944V48.0561C478.434 48.0188 479.215 48 480 48C480.785 48 481.566 48.0188 482.341 48.0561V143.944Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M491.707 142.562C490.174 142.946 488.612 143.257 487.024 143.49V48.5103C488.612 48.7431 490.174 49.0536 491.707 49.4379V142.562Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M501.073 139.139C499.555 139.882 497.993 140.547 496.39 141.129V50.8711C497.993 51.4533 499.555 52.1183 501.073 52.8611V139.139Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M510.439 133.116C508.95 134.338 507.387 135.473 505.756 136.512V55.4882C507.387 56.527 508.95 57.6616 510.439 58.8839V133.116Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M519.805 122.834C518.397 124.917 516.831 126.885 515.122 128.718V63.282C516.831 65.1154 518.397 67.0827 519.805 69.1664V122.834Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M524.488 77.943C526.752 83.517 528 89.6128 528 96C528 102.387 526.752 108.483 524.488 114.057V77.943Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M4.68293 834.299C1.64305 843.651 0 853.634 0 864C0 874.366 1.64305 884.349 4.68293 893.701V834.299Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M14.0488 914.026C12.347 911.245 10.7828 908.369 9.36585 905.41V822.59C10.7828 819.631 12.347 816.755 14.0488 813.974V914.026Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M23.4146 926.83C21.7799 924.943 20.2175 922.992 18.7317 920.981V807.019C20.2175 805.008 21.7799 803.057 23.4146 801.17V926.83Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M32.7805 936.246C31.1711 934.837 29.6092 933.375 28.0976 931.862V796.138C29.6092 794.625 31.1711 793.163 32.7805 791.754V936.246Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M42.1463 943.483C40.5504 942.4 38.9887 941.27 37.4634 940.095V787.905C38.9887 786.73 40.5504 785.6 42.1463 784.517V943.483Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M51.5122 949.092C49.9245 948.26 48.363 947.385 46.8293 946.469V781.531C48.363 780.615 49.9245 779.74 51.5122 778.908V949.092Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M60.878 953.372C59.2961 952.75 57.7347 952.087 56.1951 951.385V776.615C57.7347 775.913 59.2961 775.25 60.878 774.628V953.372Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M70.2439 956.506C68.6662 956.067 67.1049 955.59 65.561 955.074V772.926C67.1049 772.41 68.6662 771.933 70.2439 771.494V956.506Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M79.6097 958.606C78.0353 958.336 76.474 958.026 74.9268 957.68V770.32C76.474 769.974 78.0353 769.664 79.6097 769.394V958.606Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M88.9756 959.747C87.4038 959.633 85.8426 959.482 84.2927 959.293V768.707C85.8426 768.518 87.4038 768.367 88.9756 768.253V959.747Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M98.3415 959.972C97.5632 959.991 96.7827 960 96 960C95.2173 960 94.4368 959.991 93.6585 959.972V768.028C94.4368 768.009 95.2173 768 96 768C96.7827 768 97.5632 768.009 98.3415 768.028V959.972Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M107.707 959.293C106.157 959.482 104.596 959.633 103.024 959.747V768.253C104.596 768.367 106.157 768.518 107.707 768.707V959.293Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M117.073 957.68C115.526 958.026 113.965 958.336 112.39 958.606V769.394C113.965 769.664 115.526 769.974 117.073 770.32V957.68Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M126.439 955.074C124.895 955.59 123.334 956.067 121.756 956.506V771.494C123.334 771.933 124.895 772.41 126.439 772.926V955.074Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M135.805 951.385C134.265 952.087 132.704 952.75 131.122 953.372V774.628C132.704 775.25 134.265 775.913 135.805 776.615V951.385Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M145.171 946.469C143.637 947.385 142.075 948.26 140.488 949.092V778.908C142.075 779.74 143.637 780.615 145.171 781.531V946.469Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M154.537 940.095C153.011 941.27 151.45 942.4 149.854 943.483V784.517C151.45 785.6 153.011 786.73 154.537 787.905V940.095Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M163.902 931.862C162.391 933.375 160.829 934.837 159.219 936.246V791.754C160.829 793.163 162.391 794.625 163.902 796.138V931.862Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M173.268 920.981C171.783 922.992 170.22 924.943 168.585 926.83V801.17C170.22 803.057 171.783 805.008 173.268 807.019V920.981Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M182.634 905.41C181.217 908.369 179.653 911.245 177.951 914.026V813.974C179.653 816.755 181.217 819.631 182.634 822.59V905.41Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M192 864C192 874.366 190.357 884.349 187.317 893.701V834.299C190.357 843.651 192 853.634 192 864Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M144 864C144 890.51 122.51 912 96 912C69.4903 912 48 890.51 48 864C48 837.49 69.4903 816 96 816C122.51 816 144 837.49 144 864Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path d="M96 576C96 565.634 94.3569 555.651 91.3171 546.299V576H96Z" fill="currentColor" className="text-utility-brand-400" />
        <path
            d="M81.9512 525.974C83.653 528.756 85.2171 531.631 86.6341 534.59L86.6341 576H81.9512V525.974Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M72.5854 513.17C74.2201 515.057 75.7825 517.008 77.2683 519.02V576H72.5854L72.5854 513.17Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M63.2195 503.754C64.8289 505.163 66.3908 506.626 67.9024 508.138V576H63.2195L63.2195 503.754Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path d="M53.8536 496.517C55.4496 497.6 57.0113 498.731 58.5366 499.906V576H53.8536V496.517Z" fill="currentColor" className="text-utility-brand-400" />
        <path
            d="M44.4878 490.909C46.0754 491.74 47.6369 492.615 49.1707 493.532L49.1707 576H44.4878V490.909Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path d="M35.1219 486.628C36.7039 487.25 38.2653 487.913 39.8049 488.616V576H35.1219V486.628Z" fill="currentColor" className="text-utility-brand-400" />
        <path
            d="M25.7561 483.495C27.3338 483.933 28.8951 484.411 30.439 484.926L30.439 576H25.7561L25.7561 483.495Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M16.3902 481.394C17.9646 481.665 19.526 481.974 21.0732 482.32L21.0732 576H16.3902L16.3902 481.394Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M7.02438 480.253C8.59614 480.367 10.1574 480.519 11.7073 480.707L11.7073 576H7.02439L7.02438 480.253Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M0 480.028C1.55646 479.991 0.784989 479.991 2.34145 480.028L2.34146 576H7.96111e-06L0 480.028Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M192 576C192 469.961 106.039 384 0 384V432C79.529 432 144 496.471 144 576L192 576Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path d="M0 768V720C79.529 720 144 655.529 144 576L192 576C192 682.039 106.039 768 0 768Z" fill="currentColor" className="text-utility-brand-700" />
        <path d="M384 576H288L384 672V576Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M384 672L288 672L384 768L384 672Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M288 576L192 576L288 672L288 576Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M288 672H192L288 768L288 672Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M768 0H576L624 48H720V144L768 192V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M624 144H720L624 48L624 144Z" fill="currentColor" className="text-utility-brand-800" />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M576 192C469.961 192 384 277.961 384 384V576C490.039 576 576 490.039 576 384V192ZM422.4 384C422.4 312.428 471.351 252.29 537.6 235.239V384C537.6 455.571 488.649 515.709 422.4 532.761V384Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M500.199 250.376C503.11 248.721 506.08 247.159 509.105 245.693H537.6V250.376H500.199Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M485.689 259.742C487.914 258.122 490.184 256.56 492.497 255.059L537.6 255.059V259.742H485.689Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M474.053 269.107C475.859 267.504 477.702 265.943 479.583 264.424L537.6 264.424V269.107H474.053Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M464.388 278.473C465.896 276.88 467.437 275.318 469.01 273.79L537.6 273.79V278.473L464.388 278.473Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M456.218 287.839C457.494 286.252 458.801 284.691 460.137 283.156L537.6 283.156V287.839H456.218Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M449.256 297.205C450.342 295.622 451.457 294.061 452.599 292.522L537.6 292.522V297.205L449.256 297.205Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M443.315 306.571C444.239 304.992 445.189 303.43 446.167 301.888H537.6V306.571H443.315Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M438.265 315.937C439.046 314.36 439.853 312.799 440.685 311.254L537.6 311.254V315.937L438.265 315.937Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M434.015 325.303C434.666 323.728 435.343 322.167 436.045 320.62H537.6V325.303H434.015Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M430.494 334.668C431.027 333.096 431.584 331.535 432.166 329.985H537.6V334.668L430.494 334.668Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M427.651 344.034C428.073 342.463 428.52 340.902 428.99 339.351H537.6V344.034H427.651Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M425.448 353.4C425.774 351.791 426.124 350.191 426.499 348.6H537.6V353.4L425.448 353.4Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M423.872 362.649C424.09 361.08 424.332 359.519 424.597 357.966L537.6 357.966V362.649H423.872Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.861 372.015C422.982 370.447 423.127 368.886 423.294 367.332H537.6V372.015L422.861 372.015Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.422 381.381C422.448 379.814 422.498 378.253 422.571 376.698H537.6V381.381H422.422Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.4 390.746V386.064H537.587C537.566 387.63 537.522 389.191 537.455 390.746L422.4 390.746Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.4 400.112V395.429L537.181 395.429C537.066 396.997 536.927 398.558 536.765 400.112H422.4Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.4 409.478V404.795H536.205C535.992 406.364 535.756 407.925 535.497 409.478L422.4 409.478Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path d="M422.4 418.844V414.161H534.64C534.328 415.731 533.991 417.292 533.631 418.844H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            d="M422.4 428.21V423.527H532.467C532.049 425.098 531.608 426.659 531.143 428.21L422.4 428.21Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.4 437.576V432.893L529.655 432.893C529.127 434.465 528.575 436.026 527.998 437.576H422.4Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M422.4 446.942V442.259H526.167C525.521 443.833 524.85 445.394 524.154 446.942L422.4 446.942Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path d="M422.4 456.307V451.624H521.951C521.177 453.201 520.377 454.762 519.55 456.307H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M422.4 465.673V460.99H516.941C516.024 462.569 515.081 464.131 514.11 465.673H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M422.4 475.039V470.356H511.044C509.966 471.939 508.86 473.5 507.725 475.039H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M422.4 484.405V479.722H504.133C502.867 481.309 501.57 482.87 500.244 484.405H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M422.4 493.771V489.088H496.025C494.53 490.681 493.001 492.243 491.44 493.771H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            d="M422.4 503.137V498.454H486.439C484.649 500.057 482.822 501.618 480.958 503.137H422.4Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path d="M422.4 512.503V507.82H474.911C472.71 509.439 470.463 511 468.175 512.503H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M422.4 521.868V517.185H460.567C457.699 518.838 454.773 520.4 451.792 521.868H422.4Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            d="M422.4 531.234V526.551H441.311C436.937 528.311 432.464 529.876 427.902 531.234H422.4Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path d="M537.6 241.01H519.791C524.294 239.238 528.9 237.674 533.599 236.327H537.6V241.01Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M192 192C298.039 192 384 277.961 384 384V576C277.961 576 192 490.039 192 384V192ZM345.6 384C345.6 312.428 296.649 252.29 230.4 235.239V384C230.4 455.571 279.351 515.709 345.6 532.761V384Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path d="M267.8 250.376C264.89 248.721 261.92 247.159 258.895 245.693H230.4V250.376H267.8Z" fill="currentColor" className="text-utility-brand-600" />
        <path
            d="M282.311 259.742C280.086 258.122 277.816 256.56 275.503 255.059L230.4 255.059V259.742H282.311Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M293.947 269.107C292.141 267.504 290.297 265.943 288.417 264.424L230.4 264.424V269.107H293.947Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M303.612 278.473C302.104 276.88 300.563 275.318 298.99 273.79L230.4 273.79V278.473L303.612 278.473Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M311.782 287.839C310.506 286.252 309.199 284.691 307.863 283.156L230.4 283.156V287.839H311.782Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M318.744 297.205C317.658 295.622 316.543 294.061 315.4 292.522L230.4 292.522V297.205L318.744 297.205Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M324.685 306.571C323.761 304.992 322.81 303.43 321.833 301.888H230.4V306.571H324.685Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M329.734 315.937C328.954 314.36 328.147 312.799 327.315 311.254L230.4 311.254V315.937L329.734 315.937Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M333.985 325.303C333.334 323.728 332.657 322.167 331.955 320.62H230.4V325.303H333.985Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M337.506 334.668C336.973 333.096 336.416 331.535 335.834 329.985H230.4V334.668L337.506 334.668Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M340.349 344.034C339.926 342.463 339.48 340.902 339.01 339.351H230.4V344.034H340.349Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M342.551 353.4C342.226 351.791 341.876 350.191 341.5 348.6H230.4V353.4L342.551 353.4Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M344.128 362.649C343.909 361.08 343.668 359.519 343.402 357.966L230.4 357.966V362.649H344.128Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.139 372.015C345.018 370.447 344.873 368.886 344.706 367.332H230.4V372.015L345.139 372.015Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.578 381.381C345.551 379.814 345.502 378.253 345.429 376.698H230.4V381.381H345.578Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.6 390.746V386.064H230.413C230.434 387.63 230.478 389.191 230.545 390.746L345.6 390.746Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.6 400.112V395.429L230.818 395.429C230.934 396.997 231.073 398.558 231.235 400.112H345.6Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.6 409.478V404.795H231.795C232.008 406.364 232.244 407.925 232.503 409.478L345.6 409.478Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path d="M345.6 418.844V414.161H233.36C233.672 415.731 234.009 417.292 234.369 418.844H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path
            d="M345.6 428.21V423.527H235.533C235.951 425.098 236.392 426.659 236.857 428.21L345.6 428.21Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.6 437.576V432.893L238.345 432.893C238.873 434.465 239.425 436.026 240.002 437.576H345.6Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.6 446.942V442.259H241.833C242.479 443.833 243.15 445.394 243.846 446.942L345.6 446.942Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path
            d="M345.6 456.307V451.624H246.049C246.823 453.201 247.623 454.762 248.449 456.307H345.6Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path d="M345.6 465.673V460.99H251.059C251.975 462.569 252.919 464.131 253.89 465.673H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path d="M345.6 475.039V470.356H256.956C258.033 471.939 259.14 473.5 260.275 475.039H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path d="M345.6 484.405V479.722H263.866C265.133 481.309 266.429 482.87 267.756 484.405H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path d="M345.6 493.771V489.088H271.975C273.47 490.681 274.999 492.243 276.56 493.771H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path
            d="M345.6 503.137V498.454H281.561C283.351 500.057 285.178 501.618 287.042 503.137H345.6Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path d="M345.6 512.503V507.82H293.089C295.29 509.439 297.536 511 299.825 512.503H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path d="M345.6 521.868V517.185H307.433C310.301 518.838 313.227 520.4 316.208 521.868H345.6Z" fill="currentColor" className="text-utility-brand-600" />
        <path
            d="M345.6 531.234V526.551H326.689C331.063 528.311 335.536 529.876 340.098 531.234H345.6Z"
            fill="currentColor"
            className="text-utility-brand-600"
        />
        <path d="M230.4 241.01H248.209C243.706 239.238 239.1 237.674 234.401 236.327H230.4V241.01Z" fill="currentColor" className="text-utility-brand-600" />
        <path d="M192 768H384L192 960V768Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            d="M196.683 834.299C193.643 843.651 192 853.634 192 864C192 874.366 193.643 884.349 196.683 893.701V834.299Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M206.049 914.026C204.347 911.245 202.783 908.369 201.366 905.41V822.59C202.783 819.631 204.347 816.755 206.049 813.974V914.026Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M215.415 926.83C213.78 924.943 212.217 922.992 210.732 920.981V807.019C212.217 805.008 213.78 803.057 215.415 801.17V926.83Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M224.78 936.246C223.171 934.837 221.609 933.375 220.098 931.862V796.138C221.609 794.625 223.171 793.163 224.78 791.754V936.246Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M234.146 943.483C232.55 942.4 230.989 941.27 229.463 940.095V787.905C230.989 786.73 232.55 785.6 234.146 784.517V943.483Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M243.512 949.092C241.925 948.26 240.363 947.385 238.829 946.469V781.531C240.363 780.615 241.925 779.74 243.512 778.908V949.092Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M252.878 953.372C251.296 952.75 249.735 952.087 248.195 951.385V776.615C249.735 775.913 251.296 775.25 252.878 774.628V953.372Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M262.244 956.506C260.666 956.067 259.105 955.59 257.561 955.074V772.926C259.105 772.41 260.666 771.933 262.244 771.494V956.506Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M271.61 958.606C270.035 958.336 268.474 958.026 266.927 957.68V770.32C268.474 769.974 270.035 769.664 271.61 769.394V958.606Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M280.976 959.747C279.404 959.633 277.843 959.482 276.293 959.293V768.707C277.843 768.518 279.404 768.367 280.976 768.253V959.747Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M290.341 959.972C289.563 959.991 288.783 960 288 960C287.217 960 286.437 959.991 285.659 959.972V768.028C286.437 768.009 287.217 768 288 768C288.783 768 289.563 768.009 290.341 768.028V959.972Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M299.707 959.293C298.157 959.482 296.596 959.633 295.024 959.747V768.253C296.596 768.367 298.157 768.518 299.707 768.707V959.293Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M309.073 957.68C307.526 958.026 305.965 958.336 304.39 958.606V769.394C305.965 769.664 307.526 769.974 309.073 770.32V957.68Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M318.439 955.074C316.895 955.59 315.334 956.067 313.756 956.506V771.494C315.334 771.933 316.895 772.41 318.439 772.926V955.074Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M327.805 951.385C326.265 952.087 324.704 952.75 323.122 953.372V774.628C324.704 775.25 326.265 775.913 327.805 776.615V951.385Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M337.171 946.469C335.637 947.385 334.075 948.26 332.488 949.092V778.908C334.075 779.74 335.637 780.615 337.171 781.531V946.469Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M346.537 940.095C345.011 941.27 343.45 942.4 341.854 943.483V784.517C343.45 785.6 345.011 786.73 346.537 787.905V940.095Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M355.902 931.862C354.391 933.375 352.829 934.837 351.219 936.246V791.754C352.829 793.163 354.391 794.625 355.902 796.138V931.862Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M365.268 920.981C363.783 922.992 362.22 924.943 360.585 926.83V801.17C362.22 803.057 363.783 805.008 365.268 807.019V920.981Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M374.634 905.41C373.217 908.369 371.653 911.245 369.951 914.026V813.974C371.653 816.755 373.217 819.631 374.634 822.59V905.41Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M384 864C384 874.366 382.357 884.349 379.317 893.701V834.299C382.357 843.651 384 853.634 384 864Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
    </svg>
);

export const GeometricShapes01Mobile = () => (
    <svg width="751" height="63" viewBox="0 0 751 63" fill="none" className="absolute top-0 left-1/2 -translate-x-1/2 lg:hidden">
        <path
            d="M63 31.25C63 48.5089 49.0089 62.5 31.75 62.5C14.4911 62.5 0.5 48.5089 0.5 31.25C0.5 13.9911 14.4911 0 31.75 0C49.0089 0 63 13.9911 63 31.25Z"
            fill="currentColor"
            className="text-utility-brand-800"
        />
        <path d="M125.5 0H123.976V62.5H125.5V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M122.451 0H120.927V62.5H122.451V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M119.402 0H117.878V62.5H119.402V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M116.354 0H114.829V62.5H116.354V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M113.305 0H111.78V62.5H113.305V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M110.256 0H108.732V62.5H110.256V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M107.207 0H105.683V62.5H107.207V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M104.159 0H102.634V62.5H104.159V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M101.11 0H99.5854V62.5H101.11V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M98.061 0H96.5366V62.5H98.061V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M95.0122 0H93.4878V62.5H95.0122V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M91.9634 0H90.439V62.5H91.9634V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M88.9146 0H87.3902V62.5H88.9146V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M85.8659 0H84.3415V62.5H85.8659V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M82.8171 0H81.2927V62.5H82.8171V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M79.7683 0H78.2439V62.5H79.7683V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M76.7195 0H75.1951V62.5H76.7195V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M73.6707 0H72.1463V62.5H73.6707V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M70.622 0H69.0976V62.5H70.622V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M67.5732 0H66.0488V62.5H67.5732V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M64.5244 0H63V62.5H64.5244V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M110.656 15.625H79.4062V46.875H110.656V15.625Z" fill="currentColor" className="text-utility-brand-800" />
        <path
            d="M127.024 21.5816C126.035 24.626 125.5 27.8756 125.5 31.25C125.5 34.6244 126.035 37.874 127.024 40.9184V21.5816Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M130.073 47.5346C129.519 46.6291 129.01 45.6931 128.549 44.7299V17.7701C129.01 16.8069 129.519 15.8709 130.073 14.9654V47.5346Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M133.122 51.7026C132.59 51.0884 132.081 50.4532 131.598 49.7984V12.7016C132.081 12.0468 132.59 11.4116 133.122 10.7974V51.7026Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M136.171 54.7677C135.647 54.3089 135.138 53.8329 134.646 53.3405V9.15949C135.138 8.66712 135.647 8.19109 136.171 7.73229V54.7677Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M139.22 57.1235C138.7 56.7708 138.192 56.4029 137.695 56.0204V6.47964C138.192 6.09712 138.7 5.72919 139.22 5.3765V57.1235Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M142.268 58.9491C141.751 58.6784 141.243 58.3936 140.744 58.0952V4.40476C141.243 4.10643 141.751 3.82164 142.268 3.55088V58.9491Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M145.317 60.3425C144.802 60.14 144.294 59.9242 143.793 59.6955V2.80449C144.294 2.57583 144.802 2.36003 145.317 2.1575V60.3425Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M148.366 61.3625C147.852 61.2198 147.344 61.0644 146.841 60.8965V1.60352C147.344 1.43563 147.852 1.28016 148.366 1.13747V61.3625Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M151.415 62.0463C150.902 61.9582 150.394 61.8575 149.89 61.7447V0.75527C150.394 0.642467 150.902 0.541821 151.415 0.453657V62.0463Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M154.463 62.4176C153.952 62.3806 153.444 62.3313 152.939 62.27V0.23004C153.444 0.168699 153.952 0.119381 154.463 0.082381V62.4176Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M157.512 62.4909C157.259 62.497 157.005 62.5 156.75 62.5C156.495 62.5 156.241 62.497 155.988 62.4909V0.00911312C156.241 0.00304921 156.495 0 156.75 0C157.005 0 157.259 0.00304921 157.512 0.00911312V62.4909Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M160.561 62.27C160.056 62.3313 159.548 62.3806 159.037 62.4176V0.0823808C159.548 0.119381 160.056 0.168699 160.561 0.23004V62.27Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M163.61 61.7447C163.106 61.8575 162.598 61.9582 162.085 62.0463V0.453657C162.598 0.541821 163.106 0.642467 163.61 0.75527V61.7447Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M166.659 60.8965C166.156 61.0644 165.648 61.2198 165.134 61.3625V1.13747C165.648 1.28016 166.156 1.43563 166.659 1.60352V60.8965Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M169.707 59.6955C169.206 59.9242 168.698 60.14 168.183 60.3425V2.1575C168.698 2.36003 169.206 2.57583 169.707 2.80449V59.6955Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M172.756 58.0952C172.257 58.3936 171.749 58.6784 171.232 58.9491V3.55088C171.749 3.82164 172.257 4.10643 172.756 4.40476V58.0952Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M175.805 56.0204C175.308 56.4029 174.8 56.7708 174.28 57.1235V5.3765C174.8 5.72919 175.308 6.09712 175.805 6.47964V56.0204Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M178.854 53.3405C178.362 53.8329 177.853 54.3089 177.329 54.7677V7.73229C177.853 8.19109 178.362 8.66712 178.854 9.15948V53.3405Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M181.902 49.7984C181.419 50.4532 180.91 51.0884 180.378 51.7026V10.7974C180.91 11.4116 181.419 12.0468 181.902 12.7016V49.7984Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M184.951 44.7299C184.49 45.6931 183.981 46.6291 183.427 47.5346V14.9654C183.981 15.8709 184.49 16.8069 184.951 17.7701V44.7299Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M188 31.25C188 34.6244 187.465 37.874 186.476 40.9184V21.5816C187.465 24.626 188 27.8756 188 31.25Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M172.375 31.25C172.375 39.8794 165.379 46.875 156.75 46.875C148.121 46.875 141.125 39.8794 141.125 31.25C141.125 22.6205 148.121 15.625 156.75 15.625C165.379 15.625 172.375 22.6205 172.375 31.25Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M188 0C205.259 0 219.25 13.9911 219.25 31.25C219.25 13.9911 233.241 0 250.5 0V31.25C250.5 48.5089 236.509 62.5 219.25 62.5C201.991 62.5 188 48.5089 188 31.25V0Z"
            fill="currentColor"
            className="text-utility-brand-700"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M252.024 21.5816C251.035 24.626 250.5 27.8756 250.5 31.25C250.5 34.6244 251.035 37.874 252.024 40.9184V21.5816ZM255.073 47.5346C254.519 46.6291 254.01 45.6931 253.549 44.7299V17.7701C254.01 16.8069 254.519 15.8709 255.073 14.9654V47.5346ZM258.122 51.7026C257.59 51.0884 257.081 50.4532 256.598 49.7984V12.7016C257.081 12.0468 257.59 11.4116 258.122 10.7974V51.7026ZM261.171 54.7677C260.647 54.3089 260.138 53.8329 259.646 53.3405V9.15949C260.138 8.66712 260.647 8.19109 261.171 7.73229V54.7677ZM264.22 57.1235C263.7 56.7708 263.192 56.4029 262.695 56.0204V6.47964C263.192 6.09712 263.7 5.72919 264.22 5.3765V57.1235ZM267.268 58.9491C266.751 58.6784 266.243 58.3936 265.744 58.0953V4.40476C266.243 4.10643 266.751 3.82164 267.268 3.55088V58.9491ZM270.317 60.3425C269.802 60.14 269.294 59.9242 268.793 59.6955V2.80449C269.294 2.57583 269.802 2.36003 270.317 2.1575V60.3425ZM273.366 61.3625C272.852 61.2199 272.344 61.0644 271.841 60.8965V1.60352C272.344 1.43563 272.852 1.28016 273.366 1.13747V61.3625ZM276.415 62.0464C275.902 61.9582 275.394 61.8575 274.89 61.7447V0.755271C275.394 0.642467 275.902 0.541821 276.415 0.453657V62.0464ZM279.463 62.4176C278.952 62.3806 278.444 62.3313 277.939 62.27V0.23004C278.444 0.168699 278.952 0.119381 279.463 0.082381V62.4176ZM282.512 62.4909C282.259 62.497 282.005 62.5 281.75 62.5C281.495 62.5 281.241 62.497 280.988 62.4909V0.00911312C281.241 0.00304921 281.495 0 281.75 0C282.005 0 282.259 0.00304921 282.512 0.00911312V62.4909ZM285.561 62.27C285.056 62.3313 284.548 62.3806 284.037 62.4176V0.0823808C284.548 0.119381 285.056 0.168699 285.561 0.23004V62.27ZM288.61 61.7447C288.106 61.8575 287.598 61.9582 287.085 62.0464V0.453657C287.598 0.541821 288.106 0.642467 288.61 0.755271V61.7447ZM291.659 60.8965C291.156 61.0644 290.648 61.2199 290.134 61.3625V1.13747C290.648 1.28016 291.156 1.43563 291.659 1.60352V60.8965ZM294.707 59.6955C294.206 59.9242 293.698 60.14 293.183 60.3425V2.1575C293.698 2.36003 294.206 2.57583 294.707 2.80449V59.6955ZM297.756 58.0953C297.257 58.3936 296.749 58.6784 296.232 58.9491V3.55088C296.749 3.82164 297.257 4.10643 297.756 4.40476V58.0953ZM300.805 56.0204C300.308 56.4029 299.8 56.7708 299.281 57.1235V5.3765C299.8 5.72919 300.308 6.09712 300.805 6.47964V56.0204ZM303.854 53.3405C303.362 53.8329 302.853 54.3089 302.329 54.7677V7.73229C302.853 8.19109 303.362 8.66712 303.854 9.15949V53.3405ZM306.902 49.7984C306.419 50.4532 305.91 51.0884 305.378 51.7026V10.7974C305.91 11.4116 306.419 12.0468 306.902 12.7016V49.7984ZM309.951 44.7299C309.49 45.6931 308.981 46.6291 308.427 47.5347V14.9654C308.981 15.8709 309.49 16.8069 309.951 17.7701V44.7299ZM313 31.25C313 34.6244 312.465 37.874 311.476 40.9184V21.5816C312.465 24.626 313 27.8756 313 31.25Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path d="M313 31.25C313 48.5089 299.009 62.5 281.75 62.5V0C299.009 0 313 13.9911 313 31.25Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M344.25 62.5C361.509 62.5 375.5 48.5089 375.5 31.25C375.5 13.9911 361.509 0 344.25 0C326.991 0 313 13.9911 313 31.25C313 48.5089 326.991 62.5 344.25 62.5ZM344.25 46.875C352.879 46.875 359.875 39.8795 359.875 31.25C359.875 22.6206 352.879 15.625 344.25 15.625C335.621 15.625 328.625 22.6206 328.625 31.25C328.625 39.8795 335.621 46.875 344.25 46.875Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M329.768 25.3721C329.031 27.1866 328.625 29.1709 328.625 31.25C328.625 33.3291 329.031 35.3134 329.768 37.1279V25.3721Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M332.817 41.9004C332.261 41.3036 331.751 40.6632 331.293 39.9849V22.5151C331.751 21.8368 332.261 21.1964 332.817 20.5996V41.9004Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M335.866 44.4374C335.335 44.0993 334.826 43.73 334.341 43.332V19.168C334.826 18.7701 335.335 18.4007 335.866 18.0626V44.4374Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M338.915 45.9404C338.393 45.7509 337.884 45.5344 337.39 45.2926V17.2074C337.884 16.9656 338.393 16.7491 338.915 16.5596V45.9404Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M341.963 46.7089C341.447 46.6331 340.938 46.532 340.439 46.407V16.0931C340.938 15.968 341.447 15.8669 341.963 15.7911V46.7089Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M345.012 46.8567C344.76 46.8689 344.506 46.875 344.25 46.875C343.994 46.875 343.74 46.8689 343.488 46.8567V15.6433C343.74 15.6311 343.994 15.625 344.25 15.625C344.506 15.625 344.76 15.6311 345.012 15.6433V46.8567Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M348.061 46.407C347.562 46.532 347.053 46.6331 346.537 46.7089V15.7911C347.053 15.8669 347.562 15.968 348.061 16.0931V46.407Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M351.11 45.2926C350.616 45.5344 350.107 45.7509 349.585 45.9404V16.5596C350.107 16.7491 350.616 16.9656 351.11 17.2074V45.2926Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M354.159 43.3321C353.674 43.73 353.165 44.0993 352.634 44.4374V18.0626C353.165 18.4007 353.674 18.77 354.159 19.168V43.3321Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M357.207 39.9849C356.749 40.6632 356.239 41.3036 355.683 41.9004V20.5996C356.239 21.1964 356.749 21.8368 357.207 22.5151V39.9849Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path
            d="M358.732 25.3721C359.469 27.1865 359.875 29.1708 359.875 31.25C359.875 33.3292 359.469 35.3135 358.732 37.1279V25.3721Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path d="M438 0H375.5L391.125 15.625H422.375V46.875L438 62.5V0Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M391.125 46.875H422.375L391.125 15.625L391.125 46.875Z" fill="currentColor" className="text-utility-brand-800" />
        <path d="M500.5 62.5C483.241 62.5 469.25 48.5089 469.25 31.25H500.5V62.5Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M500.5 0C500.5 17.2589 486.509 31.25 469.25 31.25L469.25 1.36598e-06L500.5 0Z" fill="currentColor" className="text-utility-brand-300" />
        <path
            d="M438 4.09794e-06C455.259 2.58912e-06 469.25 13.9911 469.25 31.25L438 31.25L438 4.09794e-06Z"
            fill="currentColor"
            className="text-utility-brand-300"
        />
        <path d="M438 62.5C438 45.2411 451.991 31.25 469.25 31.25L469.25 62.5L438 62.5Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M531.75 62.5C531.75 59.1256 531.215 55.8761 530.226 52.8316V62.5H531.75Z" fill="currentColor" className="text-utility-brand-400" />
        <path
            d="M527.177 46.2154C527.731 47.121 528.24 48.0569 528.701 49.0202L528.701 62.5H527.177V46.2154Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M524.128 42.0474C524.66 42.6617 525.169 43.2969 525.652 43.9516V62.5H524.128L524.128 42.0474Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M521.079 38.9823C521.603 39.4411 522.112 39.9172 522.604 40.4095V62.5H521.079L521.079 38.9823Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M518.031 36.6266C518.55 36.9792 519.058 37.3472 519.555 37.7297V62.5H518.031V36.6266Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M514.982 34.8009C515.499 35.0717 516.007 35.3565 516.506 35.6548L516.506 62.5H514.982V34.8009Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M511.933 33.4076C512.448 33.6101 512.956 33.8259 513.457 34.0545V62.5H511.933V33.4076Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M508.884 32.3875C509.398 32.5302 509.906 32.6857 510.409 32.8536L510.409 62.5H508.884L508.884 32.3875Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M505.835 31.7037C506.348 31.7919 506.856 31.8925 507.36 32.0053L507.36 62.5H505.835L505.835 31.7037Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M502.787 31.3324C503.298 31.3694 503.807 31.4188 504.311 31.4801L504.311 62.5H502.787L502.787 31.3324Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M500.5 31.2592C501.007 31.247 500.756 31.247 501.262 31.2592L501.262 62.5H500.5L500.5 31.2592Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M563 62.4999C563 27.9822 535.018 0 500.5 0V15.625C526.388 15.625 547.375 36.6116 547.375 62.4999L563 62.4999Z"
            fill="currentColor"
            className="text-utility-brand-400"
        />
        <path
            d="M563 62.5V46.875C588.888 46.875 609.875 25.8883 609.875 0L625.5 2.59151e-05C625.5 34.5178 597.518 62.5 563 62.5Z"
            fill="currentColor"
            className="text-utility-brand-700"
        />
        <path d="M688 1.01069e-05H656.75L688 31.25V1.01069e-05Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M688 31.25L656.75 31.25L688 62.5L688 31.25Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M656.75 1.01069e-05L625.5 0L656.75 31.25L656.75 1.01069e-05Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M656.75 31.25H625.5L656.75 62.5L656.75 31.25Z" fill="currentColor" className="text-utility-brand-300" />
        <path d="M688 2.0732e-05H750.5L688 62.5V2.0732e-05Z" fill="currentColor" className="text-utility-brand-500" />
        <path
            d="M689.524 21.5816C688.535 24.626 688 27.8756 688 31.25C688 34.6244 688.535 37.8739 689.524 40.9184V21.5816Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M692.573 47.5346C692.019 46.6291 691.51 45.6931 691.049 44.7299V17.7701C691.51 16.8069 692.019 15.8709 692.573 14.9654V47.5346Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M695.622 51.7026C695.09 51.0883 694.581 50.4532 694.098 49.7984V12.7016C694.581 12.0468 695.09 11.4116 695.622 10.7974V51.7026Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M698.671 54.7677C698.147 54.3089 697.638 53.8329 697.146 53.3405V9.15948C697.638 8.66712 698.147 8.19109 698.671 7.73229V54.7677Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M701.72 57.1235C701.2 56.7708 700.692 56.4029 700.195 56.0203V6.47964C700.692 6.09712 701.2 5.72919 701.72 5.3765V57.1235Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M704.768 58.9491C704.251 58.6783 703.743 58.3935 703.244 58.0952V4.40476C703.743 4.10643 704.251 3.82164 704.768 3.55088V58.9491Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M707.817 60.3425C707.302 60.14 706.794 59.9242 706.293 59.6955V2.80449C706.794 2.57583 707.302 2.36002 707.817 2.1575V60.3425Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M710.866 61.3625C710.352 61.2198 709.844 61.0644 709.341 60.8965V1.60352C709.844 1.43563 710.352 1.28016 710.866 1.13747V61.3625Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M713.915 62.0463C713.402 61.9582 712.894 61.8575 712.39 61.7447V0.75527C712.894 0.642467 713.402 0.541821 713.915 0.453657V62.0463Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M716.963 62.4176C716.452 62.3806 715.944 62.3313 715.439 62.2699V0.23004C715.944 0.168699 716.452 0.119381 716.963 0.082381V62.4176Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M720.012 62.4909C719.759 62.4969 719.505 62.5 719.25 62.5C718.995 62.5 718.741 62.4969 718.488 62.4909V0.00911312C718.741 0.00304921 718.995 0 719.25 0C719.505 0 719.759 0.00304921 720.012 0.00911312V62.4909Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M723.061 62.2699C722.556 62.3313 722.048 62.3806 721.537 62.4176V0.0823808C722.048 0.119381 722.556 0.168699 723.061 0.23004V62.2699Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M726.11 61.7447C725.606 61.8575 725.098 61.9582 724.585 62.0463V0.453657C725.098 0.541821 725.606 0.642467 726.11 0.75527V61.7447Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M729.159 60.8965C728.656 61.0644 728.148 61.2198 727.634 61.3625V1.13747C728.148 1.28016 728.656 1.43563 729.159 1.60352V60.8965Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M732.207 59.6955C731.706 59.9242 731.198 60.14 730.683 60.3425V2.1575C731.198 2.36002 731.706 2.57583 732.207 2.80449V59.6955Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M735.256 58.0952C734.757 58.3935 734.249 58.6784 733.732 58.9491V3.55088C734.249 3.82163 734.757 4.10643 735.256 4.40476V58.0952Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M738.305 56.0203C737.808 56.4029 737.3 56.7708 736.78 57.1235V5.3765C737.3 5.72919 737.808 6.09712 738.305 6.47964V56.0203Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M741.354 53.3405C740.862 53.8329 740.353 54.3089 739.829 54.7677V7.73229C740.353 8.19109 740.862 8.66712 741.354 9.15948V53.3405Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M744.402 49.7984C743.919 50.4532 743.41 51.0883 742.878 51.7026V10.7974C743.41 11.4116 743.919 12.0468 744.402 12.7016V49.7984Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M747.451 44.7299C746.99 45.6931 746.481 46.6291 745.927 47.5346V14.9654C746.481 15.8709 746.99 16.8069 747.451 17.7701V44.7299Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <path
            d="M750.5 31.25C750.5 34.6244 749.965 37.8739 748.976 40.9184V21.5816C749.965 24.626 750.5 27.8756 750.5 31.25Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
    </svg>
);

export const GeometricShapes02Desktop = () => (
    <svg preserveAspectRatio="xMidYMid slice" className="hidden size-full lg:block" viewBox="0 0 768 960" fill="none">
        <rect width="192" height="192" transform="translate(576)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M576 96H672C672 149.019 629.019 192 576 192V96Z" fill="white" />
        <path d="M672 0C725.019 0 768 42.9807 768 96H672V0Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="192" height="192" transform="translate(0 768)" fill="white" />
        <path d="M0 864H96C96 917.019 53.0193 960 0 960V864Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M96 768L96 864C42.9807 864 -2.31755e-06 821.019 0 768L96 768Z" fill="currentColor" className="text-utility-brand-700" />
        <path d="M96 864C96 810.981 138.981 768 192 768L192 864L96 864Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M96 864C149.019 864 192 906.981 192 960H96V864Z" fill="currentColor" className="text-utility-brand-300" />
        <rect width="192" height="192" transform="translate(576 192)" fill="currentColor" className="text-utility-brand-200" />
        <path d="M672 288H768C768 341.019 725.019 384 672 384V288Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M672 288C618.981 288 576 330.981 576 384H672V288Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="192" height="192" transform="translate(192 192)" fill="white" />
        <path d="M384 288H288C288 341.019 330.981 384 384 384V288Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M288 192C341.019 192 384 234.981 384 288H288V192Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="192" height="192" transform="translate(384)" fill="white" />
        <path d="M480 96H576L480 192V96Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M480 0V96H384L480 0Z" fill="currentColor" className="text-utility-brand-500" />
        <rect width="192" height="192" transform="translate(384 384)" fill="currentColor" className="text-utility-brand-200" />
        <path d="M480 480L480 384L576 480L480 480Z" fill="white" />
        <path d="M384 480L480 480L480 576L384 480Z" fill="currentColor" className="text-utility-brand-500" />
        <rect width="192" height="192" transform="translate(384 192)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M480 384C426.981 384 384 341.019 384 288C384 234.981 426.981 192 480 192V384Z" fill="currentColor" className="text-utility-brand-700" />
        <circle cx="480" cy="288" r="48" fill="white" />
        <rect width="192" height="192" transform="translate(192 768)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M288 960C234.981 960 192 917.019 192 864C192 810.981 234.981 768 288 768V960Z" fill="currentColor" className="text-utility-brand-700" />
        <path d="M384 960C330.981 960 288 917.019 288 864C288 810.981 330.981 768 384 768V960Z" fill="white" />
        <circle cx="288" cy="864" r="48" fill="currentColor" className="text-utility-brand-500" />
        <rect width="192" height="192" transform="translate(0 576)" fill="currentColor" className="text-utility-brand-200" />
        <path
            d="M-4.19629e-06 672C-1.87874e-06 618.981 42.9807 576 96 576C149.019 576 192 618.981 192 672L-4.19629e-06 672Z"
            fill="currentColor"
            className="text-utility-brand-500"
        />
        <circle cx="96" cy="720" r="48" fill="white" />
        <rect width="192" height="192" transform="translate(192 576)" fill="white" />
        <path d="M192 672C192 618.981 234.981 576 288 576C341.019 576 384 618.981 384 672L192 672Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M288 768C234.981 768 192 725.019 192 672C192 618.981 234.981 576 288 576V768Z" fill="currentColor" className="text-utility-brand-700" />
        <circle cx="336" cy="720" r="48" fill="currentColor" className="text-utility-brand-300" />
        <rect width="192" height="192" transform="translate(0 384)" fill="white" />
        <path d="M192 576C138.981 576 96 533.019 96 480C96 426.981 138.981 384 192 384V576Z" fill="currentColor" className="text-utility-brand-700" />
        <circle cx="48" cy="480" r="48" fill="currentColor" className="text-utility-brand-300" />
        <rect width="192" height="192" transform="translate(192 384)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M192 576C245.019 576 288 533.019 288 480C288 426.981 245.019 384 192 384V576Z" fill="currentColor" className="text-utility-brand-700" />
        <path d="M384 384L384 576L288 480L384 384Z" fill="white" />
        <rect width="192" height="192" fill="white" />
        <rect x="96" y="96" width="96" height="96" fill="currentColor" className="text-utility-brand-500" />
        <rect width="96" height="96" fill="currentColor" className="text-utility-brand-200" />
        <rect width="192" height="192" transform="translate(384 576)" fill="currentColor" className="text-utility-brand-200" />
        <rect x="384" y="576" width="96" height="96" fill="currentColor" className="text-utility-brand-700" />
        <rect x="480" y="672" width="96" height="96" fill="white" />
        <rect width="192" height="192" transform="translate(0 192)" fill="currentColor" className="text-utility-brand-200" />
        <circle cx="96" cy="288" r="48" fill="white" />
        <path d="M192 384H0L96 288L192 384Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="192" height="192" transform="translate(576 768)" fill="white" />
        <circle cx="720" cy="912" r="48" fill="currentColor" className="text-utility-brand-500" />
        <circle cx="624" cy="912" r="48" fill="currentColor" className="text-utility-brand-500" />
        <path d="M576 768L768 768L672 864L576 768Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="192" height="192" transform="translate(576 576)" fill="white" />
        <circle cx="672" cy="672" r="48" fill="currentColor" className="text-utility-brand-100" />
        <path d="M768 768H576L672 672L768 768Z" fill="currentColor" className="text-utility-brand-700" />
        <path d="M768 672H576L672 576L768 672Z" fill="currentColor" className="text-utility-brand-500" />
        <rect width="192" height="192" transform="translate(192)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M384 0V192H192L384 0Z" fill="currentColor" className="text-utility-brand-700" />
        <circle cx="288" cy="96" r="48" fill="white" />
        <rect width="192" height="192" transform="translate(576 384)" fill="white" />
        <path d="M576 384L768 384L768 576L576 384Z" fill="currentColor" className="text-utility-brand-500" />
        <circle cx="672" cy="480" r="48" fill="currentColor" className="text-utility-brand-700" />
        <rect width="192" height="192" transform="translate(384 768)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M576 960H384L384 768L576 960Z" fill="currentColor" className="text-utility-brand-500" />
        <circle cx="480" cy="864" r="48" fill="white" />
    </svg>
);

export const GeometricShapes02Mobile = () => (
    <svg width="750" height="63" viewBox="0 0 700 63" fill="none" className="absolute top-0 left-1/2 -translate-x-1/2 lg:hidden">
        <rect width="62.5" height="62.5" fill="currentColor" className="text-utility-brand-300" />
        <path d="M0 31.25H31.25C31.25 48.5089 17.2589 62.5 0 62.5V31.25Z" fill="white" />
        <path d="M31.3109 0C48.5698 0 62.5609 13.9911 62.5609 31.25H31.3109V0Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="62.5" height="62.5" transform="translate(62.5)" fill="white" />
        <path d="M125.061 31.25H93.8109C93.8109 48.5089 107.802 62.5 125.061 62.5V31.25Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M93.8109 0C111.07 0 125.061 13.9911 125.061 31.25H93.8109V0Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="62.5" height="62.5" transform="translate(125)" fill="currentColor" className="text-utility-brand-200" />
        <ellipse cx="156.189" cy="31.25" rx="15.625" ry="15.625" fill="white" />
        <path d="M187.5 62.5H125L156.25 31.25L187.5 62.5Z" fill="currentColor" className="text-utility-brand-700" />
        <rect width="62.5" height="62.5" transform="translate(187.5)" fill="white" />
        <rect x="218.811" y="31.25" width="31.25" height="31.25" fill="currentColor" className="text-utility-brand-500" />
        <rect x="187.5" width="31.25" height="31.25" fill="currentColor" className="text-utility-brand-200" />
        <rect width="62.5" height="62.5" transform="translate(250)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M312.5 0V62.5H250L312.5 0Z" fill="currentColor" className="text-utility-brand-700" />
        <circle cx="281.189" cy="31.25" r="15.625" fill="white" />
        <rect width="62.5" height="62.5" transform="translate(312.5)" fill="white" />
        <path d="M343.811 31.25H375.061L343.811 62.5V31.25Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M343.75 0V31.25H312.5L343.75 0Z" fill="currentColor" className="text-utility-brand-500" />
        <rect width="62.5" height="62.5" transform="translate(375)" fill="white" />
        <path
            d="M437.5 62.5C420.241 62.5 406.25 48.5089 406.25 31.25C406.25 13.9911 420.241 0 437.5 0V62.5Z"
            fill="currentColor"
            className="text-utility-brand-700"
        />
        <circle cx="390.625" cy="31.25" r="15.625" fill="currentColor" className="text-utility-brand-300" />
        <rect width="62.5" height="62.5" transform="translate(437.5)" fill="currentColor" className="text-utility-brand-200" />
        <path d="M468.75 31.25L468.75 0L500 31.25L468.75 31.25Z" fill="white" />
        <path d="M437.5 31.25L468.75 31.25L468.75 62.5L437.5 31.25Z" fill="currentColor" className="text-utility-brand-500" />
        <rect width="62.5" height="62.5" transform="translate(500)" fill="currentColor" className="text-utility-brand-300" />
        <path
            d="M500 62.5C517.259 62.5 531.25 48.5089 531.25 31.25C531.25 13.9911 517.259 0 500 0V62.5Z"
            fill="currentColor"
            className="text-utility-brand-700"
        />
        <path d="M562.5 -3.27333e-06L562.5 62.5L531.25 31.25L562.5 -3.27333e-06Z" fill="white" />
        <rect width="62.5" height="62.5" transform="translate(562.5)" fill="white" />
        <path d="M562.5 -1.90735e-06L625 -4.63931e-06L625 62.5L562.5 -1.90735e-06Z" fill="currentColor" className="text-utility-brand-500" />
        <circle cx="593.75" cy="31.25" r="15.625" fill="currentColor" className="text-utility-brand-700" />
        <rect width="62.5" height="62.5" transform="translate(625)" fill="currentColor" className="text-utility-brand-300" />
        <path d="M656.25 62.5C638.991 62.5 625 48.5089 625 31.25C625 13.9911 638.991 0 656.25 0V62.5Z" fill="currentColor" className="text-utility-brand-700" />
        <circle cx="656.25" cy="31.25" r="15.625" fill="white" />
        <rect width="62.5" height="62.5" transform="translate(687.5)" fill="currentColor" className="text-utility-brand-200" />
        <path d="M718.75 31.25H750C750 48.5089 736.009 62.5 718.75 62.5V31.25Z" fill="currentColor" className="text-utility-brand-500" />
        <path d="M718.75 31.25C701.491 31.25 687.5 45.2411 687.5 62.5H718.75V31.25Z" fill="currentColor" className="text-utility-brand-700" />
    </svg>
);
