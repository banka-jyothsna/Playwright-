class Loginpage{

    constructor(page){
         this.page=page;
         this.userName= page.locator('#userEmail');
         this.passWord=  page.locator('[type=password]');
         this.login= page.locator('#login');
           

    }

  async goTo(){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  }

    async validlogin(username,password){
        await this.userName.fill(username);
        await this.passWord.fill(password);
        await this.login.click();
         await this.page.waitForLoadState('networkidle');
    }
}

export default Loginpage ;