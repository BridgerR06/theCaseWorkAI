import { browser } from '@wdio/globals'

/**
* main page object containing all methods, selectors and functionality
* that is shared across all page objects
*/
export default class Page {
    /**
    * Opens a sub page of CaseWork, relative to BASE_URL from .env
    * (wdio.conf.js sets it as baseUrl, with the trailing "/" added if missing).
    * @param path path of the sub page (e.g. 'account/cases')
    */
    openCaseWork (path = '') {
        return browser.url(path)
    }
}
