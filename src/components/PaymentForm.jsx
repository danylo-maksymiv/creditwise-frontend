
import { features } from '../config/toggles';



export const PaymentForm = () => {

    if (!features.newPaymentGateway) return <div className="old-payment-form">Old Gateway</div>;

    return <form className="wayforpay-form">New WayForPay Form</form>;

};

