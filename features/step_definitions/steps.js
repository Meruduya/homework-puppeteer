const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber')
const puppeteer = require('puppeteer')
const assert = require('assert')
const selectors = require('../../fixtures/selectors')
const data = require('../../fixtures/seats')

setDefaultTimeout(60000)

let browser
let page

Before(async () => {
  browser = await puppeteer.launch({ headless: true })
  page = await browser.newPage()
  await page.goto('http://qamid.tmweb.ru/client/index.php', {
    waitUntil: 'domcontentloaded'
  })
})

After(async () => {
  await browser.close()
})

Given('I am on the cinema website', async () => {
  await page.waitForSelector(selectors.days)
})

When('I select Saturday', async () => {
  const days = await page.$$(selectors.days)
  await days[2].click()
})

When('I click on available seance', async () => {
  await page.waitForSelector(selectors.seanceTime)
  await page.click(selectors.seanceTime)
})

When('I select seat in row 1 seat 1', async () => {
  await page.waitForSelector(selectors.buyingScheme)
  await page.click(`${selectors.buyingScheme} > :nth-child(1) > :nth-child(1)`)
})

When('I select seats from fixtures', async () => {
  await page.waitForSelector(selectors.buyingScheme)
  for (const seat of data.seats) {
    await page.click(`${selectors.buyingScheme} > :nth-child(${seat.row}) > :nth-child(${seat.seat})`)
  }
})

When('I click book button', async () => {
  await page.click(selectors.acceptButton)
  await page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 60000 })
})

Then('I should see booking confirmation', async () => {
  const text = await page.$eval('body', el => el.innerText)
  assert.ok(text.toUpperCase().includes(selectors.successMessage))
})

Then('I should see disabled seance', async () => {
  await page.waitForSelector(selectors.disabledSeance)
  const disabledSeance = await page.$(selectors.disabledSeance)
  assert.ok(disabledSeance !== null)
})