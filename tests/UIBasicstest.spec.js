const { test, expect } = require('@playwright/test')

test.describe.configure({ mode: 'parallel' });
test('@web Browser context playwright test', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const url = await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

});


test('get started link', async ({ page }) => {
  const username = page.locator('#username');
  const password = page.locator("[id='password']");
  const signIn = page.locator('#signInBtn');
  const cardTitles = page.locator('.card-title a');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const title = await page.title();
  console.log(title);
  await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  await username.fill('Nisha');
  await password.fill('Nisha')
  await signIn.click();
  const errorMessage = page.locator("[style*='block']");
  console.log(errorMessage.textContent);
  await expect(errorMessage).toContainText('Incorrect username/password');
  await username.fill('rahulshettyacademy');
  await password.fill('learning');
  await signIn.click();
  console.log(await cardTitles.first().textContent());
  console.log(await cardTitles.nth(2).textContent());
  console.log(await cardTitles.allTextContents());
});

test("@web UI Controls", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const username = page.locator('#username');
  const password = page.locator("[id='password']");
  const signIn = page.locator('#signInBtn');
  const cardTitles = page.locator('.card-title a');
  const docLink = page.locator('[href*=documents-request]')
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  // If the actions needs to be performed in parallel intensionally then we use Promise.all([])
  const [newPage] = await Promise.all(
    [
      context.waitForEvent('page'),
      docLink.click(),
    ])
  const fullText = await newPage.locator('[class="im-para red"]').textContent();
  const splitedText = fullText.split("@");
  const domainText = splitedText[1].split(".");
  console.log(domainText[0]);
  // Switch back to the parent page
  await page.bringToFront();
  await username.fill(domainText[0]);
  // When the field updated dynamically to the edit box then use input Value
  console.log(await username.inputValue());
  await password.fill('learning');
  await page.locator('span.checkmark').last().click();
  expect(page.locator('.modal-body')).toBeVisible();
  await page.locator('#okayBtn').click();
  await expect(page.locator('span.checkmark').last()).toBeChecked();
  console.log(await page.locator('span.checkmark').last().isChecked());
  const dropdown = page.locator('select.form-control');
  await dropdown.selectOption("consult");
  await page.locator('#terms').click();
  await expect(page.locator('#terms')).toBeChecked();
  await page.locator('#terms').uncheck();
  expect(await page.locator('#terms').isChecked()).toBeFalsy();
  await expect(page.locator('[class="blinkingText"]')).toBeVisible();
  await expect(docLink).toHaveAttribute('class', 'blinkingText');
  await signIn.click();
  console.log(await cardTitles.first().textContent());
  console.log(await cardTitles.nth(2).textContent());
  console.log(await cardTitles.allTextContents());


})

test('Label locator practice',async({page})=>{

  await page.goto('https://rahulshettyacademy.com/angularpractice/');

 await page.getByLabel('Check me out if you Love IceCreams!').click();
 await page.getByPlaceholder('Password').fill('Password123');
 await page.getByLabel('Gender').selectOption('Female');
 await page.getByLabel('Employed').click();
  await page.getByRole('button',{name:'Submit'}).click();
  await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
  expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();
  await page.getByRole('link',{name:'Shop'}).click();
  await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click();

});

test('UI Automation pracice', async({page})=>{
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  await page.locator("#mousehover").hover();
  await page.locator('#confirmbtn').click();  
  page.on('dialog',dialog=>dialog.accept());
await expect(page.locator('#displayed-text')).toBeVisible();
await page.locator('#hide-textbox').click();
await expect (page.locator('#displayed-text')).toBeHidden();
await page.frameLocator('#courses-iframe').locator('a[href*="mentorship"]').first().click();



})




