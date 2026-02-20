import Loginpage from './Loginpage';
import Dashboard from './Dashboard';
import Cartdashboard from './Cartdashboard';
import Checkoutpage from './Checkoutpage';
class POManager{
    constructor(page){
        this.page=page;
        this.loginpage=new Loginpage(this.page);
        this.dashboard=new Dashboard(this.page);
        this.cartdashboard=new Cartdashboard(this.page);
        this.checkoutpage=new Checkoutpage(this.page);
    }
    getLoginpage(){
        return this.loginpage;
    }
    getDashboard(){
        return this.dashboard;
    }
    getCartdashboard(){
        return this.cartdashboard;
    }
    getCheckoutpage(){
        return this.checkoutpage;
    }
}
export default POManager;