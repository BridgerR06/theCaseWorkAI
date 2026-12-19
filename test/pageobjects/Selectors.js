// Every selector for the New Case and Add Task tests lives here.
// The data-testid values are PLACEHOLDERS. When you get the real selectors,
// change them here and nothing else needs to move.

const tid = (id) => `[data-testid="${id}"]`;

export const LOGIN = {
    path: '', // TODO: login page path, relative to BASE_URL
    username: tid('login-username'), // TODO: username / email field
    password: tid('login-password'),
    submit: tid('login-submit'),
    appLogo: tid('app-logo'), // shows once the app has loaded after login
};

export const COMMON = {
    calendarToday: '.calendar [aria-current="date"]', // TODO: today's cell in the date picker
    calendarDay: (day) => `//div[contains(@class,"calendar")]//button[normalize-space()="${day}"]`, // TODO
    calendarNext: tid('calendar-next'),
    calendarPrev: tid('calendar-prev'),
    // Exact text match: $() throws if more than one element matches, so "contains" would
    // break on a short name like "ale" that is part of several options.
    option: (text) => `//*[@role="option"][normalize-space()="${text}"]`, // TODO: dropdown option
    // Matches EVERY option. Use with $$(), e.g. $$(C.options)[0]; never with $().
    options: '[role="option"]',
    successToast: tid('toast-success'),
    errorToast: tid('toast-error'),
};

export const NEW_CASE = {
    casesPagePath: 'account/cases', // TODO: confirm the Cases page path
    openButton: tid('create-case-button'),
    window: tid('new-case-window'),
    title: tid('new-case-title'),

    // Header buttons
    applyTemplate: tid('apply-template'),
    createBtn: tid('create-case'),
    cancelBtn: tid('cancel-case'),

    // Section headings
    sectionCaseInfo: tid('section-case-info'),
    sectionAssigned: tid('section-assigned-to'),
    sectionAffiliated: tid('section-affiliated-parties'),
    sectionNotes: tid('section-notes'),
    sectionEvents: tid('section-events'),

    // Case Info fields
    caseName: tid('case-name'),
    retainedDate: tid('retained-date'),
    retainedDateIcon: tid('retained-date-picker'),
    type: tid('case-type'),
    status: tid('case-status'),
    retainedBy: tid('retained-by'),
    description: tid('case-description'),
    descriptionCount: tid('case-description-count'),
    overview: tid('case-overview'),
    overviewCount: tid('case-overview-count'),
    requiredStars: '.required-star', // TODO: the red * after labels
    infoIconType: tid('info-type'),
    infoIconStatus: tid('info-status'),
    infoIconRetainedBy: tid('info-retained-by'),
    tooltip: '[role="tooltip"]',

    // Billing
    billingSwitch: tid('billing-toggle'),
    billedHourlyLabel: tid('billed-hourly-label'),
    fixedFeeLabel: tid('fixed-fee-label'),
    estimatedHours: tid('estimated-hours'),
    fixedFee: tid('fixed-fee'),

    // Contacts card
    contactsCard: tid('contacts-card'),
    contactItems: tid('contact-item'),
    addContact: tid('add-contact'),
    contactSlider: tid('contact-create-slider'),
    contactName: tid('contact-name'),
    contactCreate: tid('contact-create'),
    contactCancel: tid('contact-cancel'),

    // Assigned To
    assignCase: tid('assign-case'),
    userPicker: tid('user-picker'),
    userPickerConfirm: tid('user-picker-confirm'),
    userPickerClose: tid('user-picker-close'),
    assignedUsers: tid('assigned-user'),
    removeAssigned: (name) => `//*[@data-testid="assigned-user"][contains(., "${name}")]//button`,

    // Affiliated Parties
    addAffiliated: tid('add-affiliated-party'),
    partyName: tid('party-name'),
    partyRole: tid('party-role'),
    partySave: tid('party-save'),
    partyCancel: tid('party-cancel'),
    partyErrors: '.party-form .field-error', // TODO
    parties: tid('affiliated-party'),
    removeParty: (name) => `//*[@data-testid="affiliated-party"][contains(., "${name}")]//button`,
    duplicateWarning: tid('duplicate-warning'),

    // Notes
    noteText: tid('note-text'),
    noteCount: tid('note-count'),
    addNote: tid('add-note'),

    // Events
    noEvents: '//*[text()[normalize-space()="No Events Scheduled yet"]]', // the element holding the text itself
    addEvent: tid('add-event'),
    eventForm: tid('event-form'),
    eventTitle: tid('event-title'),
    eventStart: tid('event-start'),
    eventEnd: tid('event-end'),
    eventUser: tid('event-user'),
    eventOtherInputs: '[data-testid="event-form"] input[type="text"]:not([data-testid="event-title"])', // TODO
    eventBillable: tid('event-billable'),
    eventCheckboxes: '[data-testid="event-form"] input[type="checkbox"]:not([data-testid="event-billable"])', // TODO
    eventDiscussion: tid('event-discussion-tab'),
    eventComment: tid('event-comment'),
    eventSave: tid('event-save'),
    eventErrors: '[data-testid="event-form"] .field-error', // TODO
    fieldErrors: '.field-error', // TODO: any field error message in the window (use with $$)
    eventItems: tid('event-item'),
    deleteEvent: (title) => `//*[@data-testid="event-item"][contains(., "${title}")]//button[@aria-label="Delete"]`,

    // Case list and opened case
    caseListSearch: tid('case-search'),
    caseRow: (name) => `//*[@data-testid="case-row"][contains(., "${name}")]`,
    caseHeaderName: tid('case-header-name'),

    // Casey AI button
    caseyButton: tid('casey-button'),
    caseyPanel: tid('casey-panel'),

    // Required fields and Create
    caseNameError: tid('case-name-error'),
    retainedDateClear: tid('retained-date-clear'),
    retainedByClear: tid('retained-by-clear'),

    // Cancel and templates
    noTemplates: tid('no-templates'),
    templateOptions: tid('template-option'),
    discardPrompt: tid('discard-prompt'),
    discardConfirm: tid('discard-confirm'),
    clientsPagePath: 'account/clientsParties',
    clientRow: (name) => `//*[@data-testid="client-row"][contains(., "${name}")]`,
    clientActiveCases: tid('client-active-cases'), // inside a client row
};

export const ADD_TASK = {
    homePath: '', // TODO: home page path
    openButton: tid('add-task-button'),
    window: tid('add-task-window'),
    header: tid('add-task-header'),

    title: tid('task-title'),
    titleError: tid('task-title-error'),
    assignedTo: tid('task-assigned-to'),
    billable: tid('task-billable'),
    billableLabel: tid('task-billable-label'),

    tabDetails: tid('tab-details'),
    tabDiscussion: tid('tab-discussion'),
    tabDocuments: tid('tab-documents'),

    description: tid('task-description'),
    descriptionCount: tid('task-description-count'),
    descriptionError: tid('task-description-error'),
    results: tid('task-results'),
    resultsCount: tid('task-results-count'),
    dueBy: tid('task-due-by'),
    dueByIcon: tid('task-due-by-picker'),
    category: tid('task-category'),
    estimatedHours: tid('task-estimated-hours'),
    caseSelect: tid('task-case'),
    caseError: tid('task-case-error'),

    saveBtn: tid('task-save'),
    closeBtn: tid('task-close'),

    // Discussion and Documents tabs
    commentInput: tid('task-comment'),
    commentPost: tid('task-comment-post'),
    comments: tid('task-comment-item'),
    documentsArea: tid('task-documents'),

    // Where saved tasks are listed
    taskRow: (title) => `//*[@data-testid="task-row"][contains(., "${title}")]`,
    taskSearch: tid('task-search'),
};
