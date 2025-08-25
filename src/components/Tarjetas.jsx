export default function Tajetas({ titulo, imagen, texto }) {
    return (
        <div className="card mt-2" id="productos">
            <img src={imagen} alt="" className="card-img-top" />
            <div className="card-body">
                <h5 className="card-title">
                    {titulo}
                </h5>
                <div className="card-text">
                    {texto}
                </div>
            </div>
        </div>
    )
}