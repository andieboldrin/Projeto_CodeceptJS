Feature('login');

Scenario('Login com sucesso', ({ I }) => {
    I.amOnPage('http://automationpratice.com.br/')

    I.waitForVisible('a[href="/login"]:visible', 20)
    I.click('a[href="/login"]:visible')
    I.seeInCurrentUrl('/login')
    
    I.waitForText('Login', 10)
    I.fillField('#user','andieboldrin@gmail.com')
    I.fillField('#password', '123456')
    I.click('#btnLogin')

    I.waitForText('Login realizado', 3)
}).tag('@sucesso')

Scenario('Tentando Logar digitando apenas o e-mail', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/');

    I.waitForVisible('a[href="/login"]:visible', 20)
    I.click('a[href="/login"]:visible')
    I.seeInCurrentUrl('/login')
    
    I.waitForText('Login', 10)
    I.fillField('#user','andieboldrin@gmail.com')
    I.click('#btnLogin')

    I.waitForText('Senha inválida', 3)      
}).tag('@só email')

Scenario('Tentando logar sem digitar e-mail e senha', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/')

    I.waitForVisible('a[href="/login"]:visible', 20)
    I.click('a[href="/login"]:visible')
    I.seeInCurrentUrl('/login')
    
    I.waitForText('Login', 10)
    I.click('#btnLogin')

    I.waitForText('E-mail inválido', 3)  
}).tag('@sem nada')

Scenario('Tentando Logar digitando apenas a senha', ({ I }) => {

    I.amOnPage('http://automationpratice.com.br/');

    I.waitForVisible('a[href="/login"]:visible', 20)
    I.click('a[href="/login"]:visible')
    I.seeInCurrentUrl('/login')
    
    I.waitForText('Login', 10)
    I.fillField('#password','123456')
    I.click('#btnLogin')

    I.waitForText('E-mail inválido', 3)
}).tag('@só senha')