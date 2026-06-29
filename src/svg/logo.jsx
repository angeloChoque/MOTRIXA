// ...existing code...
export default function Logo(props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 100" width="100%" height="100%" {...props}>
            <style>{`
                .title { font-family: 'Arial Black', Impact, sans-serif; font-size: 64px; font-weight: 900; font-style: italic; }
                .text-white { fill: #FFFFFF; }
                .text-green { fill: #39b54a; }
                .subtitle { font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: bold; letter-spacing: 0.5px; }
            `}</style>

            <text x="10" y="65" className="title">
                <tspan className="text-white">MOTRI</tspan><tspan className="text-green">XA</tspan>
            </text>

            <text x="15" y="88" className="subtitle text-green">TODO PARA TU MOTO, EN UN SOLO LUGAR</text>
        </svg>
    );
}
// ...existing code...