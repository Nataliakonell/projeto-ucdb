import './styles.css'
import ucdbbanner from '../../assets/ucdb-banner.jpg'
import Footer from '../../components/Footer'

export default function Home() {
    return (
        <>      <nav className="banner">
            <div className="img-banner">
                <img src={ucdbbanner} alt="UCDB Banner" />
            </div>
            <div className="title">
                <h1>A UCDB é o lugar certo para o seu evento acontecer</h1>
                <div className="paragraph">
                    <p>Mais de 200 opções exclusivas para seus eventos, Reuniões e Treinamentos</p>
                </div>
            </div>
        </nav>

            <div className="selection">
                <div>
                    
                    <div className="selection-box"><ul className='grups-box'>
                        <li>Sala de Aula</li>
                        <li>Auditório</li>
                        <li>Sala de reunião</li>
                        <li>Ginásio</li>
                        <li>Paróquia</li>
                        <li>Espaço de eventos</li>
                        <li>Laboratório</li>
                        <li>Não sei</li>
                    </ul>
                    <ul className="comodidade-box">
                        <li className="wifi"> <input type="checkbox" className="small-checkbox" /> Wi-Fi</li>
                        <li><input type="checkbox" className="small-checkbox" /> Ar Condicionado</li>
                        <li><input type="checkbox" className="small-checkbox" /> Projetor</li>
                    </ul>
                    <div className="max-capacity">
                        <span>Capacidade Máxima</span>
                        <input type="number" />
                    </div>
                    <div className="search">
                        <input type="text" placeholder="Buscar..." />
                    </div>
                </div></div>
            </div>
        <Footer />
        </>

    )
}