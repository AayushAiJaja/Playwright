const {test, expect} = require('@playwright/test');

test('Fill Student Registration Form', async ({ page }) => {
    
    await page.goto('https://www.qa-practice.com/forms/practice-form');
    
    await page.getByPlaceholder('First Name').fill('Ram');
    console.log("Filled first name");

    await page.getByPlaceholder('Last Name').fill('Thapa');
    console.log("Filled last name");

    await page.getByPlaceholder('name@example.com').fill('ramthapa@gmail.com');
    console.log("Filled email");

    await page.getByRole('radio', { name: 'Male', exact: true }).check({ force: true });
    console.log("Filled gender");

    await page.getByPlaceholder('Mobile Number').fill('9841234567');
    console.log("Filled mobile number");

    await page.getByPlaceholder('Type to search subjects...').fill('Computer Science');
    await page.getByText('Computer Science', { exact: true }).click();

    await page.getByPlaceholder('Type to search subjects...').fill('Physics');
    await page.getByText('Physics', { exact: true }).click();
    console.log("Filled subjects");

    // await page.getByRole('checkbox', { name: 'Sports' }).check({ force: true });
    // await page.getByRole('checkbox', { name: 'Reading' }).check({ force: true });

    await page.locator('#hobbies_0').click();
    await page.locator('#hobbies_1').click();
    console.log("Filled hobbies");

    await page.getByPlaceholder('Current Address').fill('Kathmandu, Nepal');
    console.log("Filled address");

    await page.locator('.custom-dropdown-control').nth(0).click();
    await page.locator('.custom-dropdown-option', { hasText: 'NCR' }).click();

    await page.locator('.custom-dropdown-control').nth(1).click();
    await page.locator('.custom-dropdown-option', { hasText: 'Delhi' }).click();

    await page.locator('#submit-id-submit').click();

})
