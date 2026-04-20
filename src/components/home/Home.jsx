import  "./Home.css";
import '../../App.css';

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faDownload } from '@fortawesome/free-solid-svg-icons';

export function Home(){
    return<div className=" gap-2 home" id="accueil">
        <div className="home-div">
            <div>
                 <div className="accueil">
                    Bonjour<span>.  </span>
                </div>
                <div className="present">
                    Je suis<br></br> <span>Tsiory</span> Lovaniaina RANDRIANOMENJANAHARY
                </div>
                <div className="job">
                    Développeur web
                </div>
               <a 
                    href="/CV_Tsiory_Lovaniaina_RANDRIANOMENJANAHARY.pdf"
                    download="CV_Tsiory.pdf"
                    className="cv"
                    
                >
                    <div className="button">
                        {/* <FontAwesomeIcon icon={faDownload} /> */}
                        Télécharger mon CV
                    </div>
               </a>
            </div>
           
                        
        </div>
         <div className="home-photo">
            <div className="photo-bloc">
                <img src="public/pdp3.png" alt="" />

            </div>
          {/* <img src="/logo192.png" alt="" /> */}
                       
        </div>
    
    </div>
}