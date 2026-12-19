// Billing switch, Estimated Hours and Fixed Fee (New Case pop up).

import { NewCasePage } from './NewCasePage.js';
import { NEW_CASE as S } from './Selectors.js';
import { clearField } from './Helpers.js';

class NewCaseBillingPage extends NewCasePage {
    get billingSwitch() { return $(S.billingSwitch); }
    get billedHourlyLabel() { return $(S.billedHourlyLabel); }
    get fixedFeeLabel() { return $(S.fixedFeeLabel); }
    get estimatedHours() { return $(S.estimatedHours); }
    get fixedFee() { return $(S.fixedFee); }

    /** True when the switch is on Fixed Fee. */
    async isFixedFee() {
        const checked = await this.billingSwitch.getAttribute('aria-checked');
        return checked === 'true';
    }

    /** Clears Estimated Hours, types a value, presses Tab and returns what the field kept. */
    async tryHours(value) {
        await clearField(this.estimatedHours);
        await this.estimatedHours.addValue(value);
        await browser.keys('Tab');
        return this.estimatedHours.getValue();
    }

    /** Same as tryHours, for the fixed fee field. */
    async tryFee(value) {
        await clearField(this.fixedFee);
        await this.fixedFee.addValue(value);
        await browser.keys('Tab');
        return this.fixedFee.getValue();
    }

    /** Switches to Fixed Fee if it isn't already. */
    async switchToFixedFee() {
        if (!(await this.isFixedFee())) await this.billingSwitch.click();
    }
}

export default new NewCaseBillingPage();
