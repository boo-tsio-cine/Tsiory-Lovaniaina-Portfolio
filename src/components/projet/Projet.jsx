import { Modal } from '../modal/Modal'
import './Projet.css'



export function Projet(){
    

    
    return<div className="projet" id="projet">
        <div className="projet-title">
            <h1>Projet</h1>
        </div>
        <div className="projet-list">
            <div className="card">
                <div className="photo">
                    <img src="" alt="" srcset="public/rh.jpg" />
                    
                </div>
                <div className="content">
                    <h3>Gestion des ressources humaines</h3>
                    <p>
                        Une site qui sert à la gestion des ressources humaines dans une entreprise
                    </p>
                    <div className="content-bouton">
                        <button>Détail</button>
                        <a href="https://github.com/boo-tsio-cine/grh.git" target="_blank" rel="noopener noreferrer">Lien</a>
                    </div>
                </div>
            </div>
            <div className="card">
                <div className="photo">
                    <img src="" alt="" srcset="public/gestionforation.jpg" />
                    
                </div>
                <div className="content">
                    <h3>Gestion des formation</h3>
                    <p>
                         Création d'un site web pour la gestion des formations organisées par le gouvernement, géré par le ministère. 
                    </p>
                    <div className="content-bouton">
                        <button>Détail</button>
                        <a href="https://github.com/boo-tsio-cine/metfp.git" target="_blank" rel="noopener noreferrer">Lien</a>
                    </div>
                </div>
            </div>
            <div className="card">
                <div className="photo">
                    <img src="" alt="" srcset="public/wp.jpeg" />
                    
                </div>
                <div className="content">
                    <h3>Site du BookNews Madagascar</h3>
                    <p>
                        Création du site web de l'entreprise pour renforcer sa présence en ligne. 
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos mollitia, ratione ut iusto tempore dolore.
                    </p>
                    <div className="content-bouton">
                        <button>Détail</button>
                        {/* <a href="https://booknewsmada.com" target="_blank" rel="noopener noreferrer">Lien</a> */}
                    </div>
                </div>
            </div>
            <div className="card">
                <div className="photo">
                    <img src="" alt="" srcset="public/itsm.jpeg" />
                    
                </div>
                 <div className="content">
                    <h3>Gestion du parc informatique</h3>
                    <p>
                         Mise en place d'une application de gestion du parc informatique.
                    </p>
                    <div className="content-bouton">
                        <button>Détail</button>
                        {/* <a href="https://github.com/votre-repo/gestion-parc-informatique" target="_blank" rel="noopener noreferrer">Lien</a> */}
                    </div>
                </div>
            </div>
        </div>
    </div>
}