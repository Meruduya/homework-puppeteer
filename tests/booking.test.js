const puppeteer = require('puppeteer')
const selectors = require('../fixtures/selectors')
const data = require('../fixtures/seats')

jest.setTimeout(30000)

describe('Booking tickets', () => {
  let browser
  let page

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: true })
    page = await browser.newPage()
  })

  afterAll(async () => {
    await browser.close()
  })

  beforeEach(async () => {
    await page.goto('http://qamid.tmweb.ru/client/index.php', {
      waitUntil: 'domcontentloaded'
    })
  })

  it('happy path 1: can book a seat in available hall', async () => {
    await page.waitForSelector(selectors.days)
    const days = await page.$$(selectors.days)
    await days[2].click()

    await page.waitForSelector(selectors.seanceTime)
    await page.click(selectors.seanceTime)

    await page.waitForSelector(selectors.buyingScheme)
    await page.click(`${selectors.buyingScheme} > :nth-child(1) > :nth-child(1)`)

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.click(selectors.acceptButton)
    ])

    const text = await page.$eval('body', el => el.innerText)
    expect(text.toUpperCase()).toContain(selectors.successMessage)
  })

  it('happy path 2: can book multiple seats', async () => {
    await page.waitForSelector(selectors.days)
    const days = await page.$$(selectors.days)
    await days[2].click()

    await page.waitForSelector(selectors.seanceTime)
    await page.click(selectors.seanceTime)

    await page.waitForSelector(selectors.buyingScheme)
   for (const seat of data.seats) {
  await page.click(`${selectors.buyingScheme} > :nth-child(${seat.row}) > :nth-child(${seat.seat})`)
}

    await Promise.all([
      page.waitForNavigation(),
      page.click(selectors.acceptButton)
    ])

    const text = await page.$eval('body', el => el.innerText)
    expect(text.toUpperCase()).toContain(selectors.successMessage)
  })

  it('sad path: cannot book disabled seance', async () => {
    await page.waitForSelector(selectors.disabledSeance)

    const disabledSeance = await page.$(selectors.disabledSeance)

    expect(disabledSeance).not.toBeNull()
  })
})