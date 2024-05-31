import puppeteer from 'puppeteer';

(async () => {
    const browser = await puppeteer.launch({
        headless: false,
    });
    const page = await browser.newPage();
    await page.goto('https://www.duckduckgo.com/');
    const searchBox = await page.waitForSelector('#searchbox_input');
    await searchBox.type('quotes.toscrape.com');
    await page.keyboard.press('Enter');
    await page.waitForSelector('[data-testid="result-title-a"]');
    const web = await page.$('[data-testid="result-title-a"]');
    await web.click();
    await page.waitForSelector('.quote');
    const quotes = await page.evaluate(() => {
        const quoteElements = document.querySelectorAll('.quote');
        const quotesArray = [];
        for (const quoteElement of quoteElements) {
            const quoteText = quoteElement.querySelector('.text').innerText;
            quotesArray.push(quoteText);
        }
        return quotesArray;
    });

    console.log(await page.title());
    console.log(quotes);
    await browser.close();
})();
