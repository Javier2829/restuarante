export default function Conocenos({ image, texto }) {
    return (
        <div className="row my-5 justify-content-center align-items-center" id="conocenos">

            {/* Imagen */}
            <div className="col-md-4 text-center">
                <img src={image} alt="conócenos" className="rounded mx-auto d-block w-75" />
            </div>

            {/* Texto */}
            <div className="col-md-4 d-flex align-items-center">
                <p className="text-center mb-0 ms-3">{texto}</p>
            </div>

            {/* Mapa */}
            <div className="col-md-4">
                <div className="ratio ratio-4x3">
                    <iframe
                        src="https://maps.google.com/maps?width=520&amp;height=400&amp;hl=es&amp;q=Los%20molinos%202130%20Villarrica+(Local%20Comercial)&amp;t=h&amp;z=17&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                        title="Ubicación"
                        allowFullScreen
                        loading="lazy"
                        className="rounded border"
                    ></iframe>
                </div>
            </div>

        </div>
    )
}
