import {test,expect}from'@playwright/test';
import { SignupPage } from '../pages/SignUpPage';
import { AnonymousSignUpPage } from '../pages/AnonymousSignupPage';
import { LoginPage } from '../pages/LoginPage';

test('signup with valid email',async({page})=>{

    const signupPage = new SignupPage(page);
    await signupPage.navigate();
    await signupPage.signup('ramya', 'ramyasridevarapalli23@gmail.com', '12345678');
    const result = await signupPage.getSignupResult();

   if (result === 'Signup success') {
     await expect(signupPage.signupSuccess).toBeVisible();
    } else if (result === 'User Already Registered') {
      await expect(signupPage.alreadyRegistered).toBeVisible();
    }

});
test('signup anonymously',async({page})=>{
    const anonymousPage = new AnonymousSignUpPage(page);
    await anonymousPage.navigate();
    await anonymousPage.anonymousSignup('abcd','qwertyuio');

    const anonymousResult = await anonymousPage.getAnonymousSignupResult();
    if (anonymousResult === 'Anonymous Signup Success') {
      await expect(anonymousPage.loginSuccesful).toBeVisible();}
    else if (anonymousResult === 'Anonymous User Already Exists') {
        await expect(anonymousPage.anonymousUserExists).toBeVisible();
    }
});

test('user login with email', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login('ramyasri09d@gmail.com', '12345678');

  const loginResult = await loginPage.getLoginResult();
  if (loginResult === 'Login success') {
    await expect(loginPage.loginSuccesful).toBeVisible();
  } else if(loginResult ==='Invalid Credentials'){
    await expect(loginPage.loginFailed).toBeVisible();
  }

});

test('anonymous user login', async ({ page }) => {

  const anonymousPage = new AnonymousSignUpPage(page);
  await anonymousPage.navigate();
  await anonymousPage.anonymousSignup('abcde','12345678');

  const anonymousLoginResult = await anonymousPage.getAnonymousLoginResult();
  if (anonymousLoginResult === 'Login success') {
    await expect(anonymousPage.loginSuccesful).toBeVisible();
  } else if(anonymousLoginResult === 'Anonymous User Already Exists') {
    await expect(anonymousPage.anonymousUserExists).toBeVisible();
   }
});