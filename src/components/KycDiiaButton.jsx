
import { features } from '../config/toggles';



export const KycDiiaButton = () => {

    if (!features.kycDiia) return null;

    return <button className="btn-diia">Verify with Diia</button>;

};


// Added mobile responsive CSS classes

