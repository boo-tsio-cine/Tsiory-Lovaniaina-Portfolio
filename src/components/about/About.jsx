import './About.css';
import '../../App.css';

export function About(){
    return<div id="apropos" className='about'>
        <h1 className="about-title">A propos de moi</h1>
        <div className='about-container'>
            <div className='about-card'>
                <div className="about-header">
                    {/* <div className="about-avatar">TR</div> */}
                    <div className="about-header-text">
                        <h2 className="about-name">Tsiory Lovaniaina</h2>
                        <h2 className="about-lastname">RANDRIANOMENJANAHARY</h2>
                        <span className="about-role">Développeur Web</span>
                    </div>
                </div>
                <div className="about-body">
                    <p className="about-intro">Développeur web passionné, basé à Antananarivo, Madagascar.</p>
                    <p className="about-text">Je suis disponible pour collaborer sur des projets web, des missions freelance ou des opportunités professionnelles.</p>
                    <div className="about-details">
                        <div className="about-item">
                            <span className="about-icon">📍</span>
                            <span>Anosibe Ouest I, Antananarivo</span>
                        </div>
                        <div className="about-item">
                            <span className="about-icon">📧</span>
                            <span>tsiorrandrianomenjanahary@gmail.com</span>
                        </div>
                        <div className="about-item">
                            <span className="about-icon">📞</span>
                            <span>+261 34 74 634 09</span>
                        </div>
                    </div>
                </div>
                <div className="about-footer">
                    <p className="about-cta">Contactez-moi pour transformer vos idées en solutions concrètes.</p>
                </div>
            </div>
        </div>
    </div>
}