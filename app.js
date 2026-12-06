/* ==========================================================================
   HelpNow — Elderly Emergency SOS Progressive Web App
   Plain Vanilla JavaScript | LocalStorage Only | Multilingual (EN / KN / HI)
   ========================================================================== */

'use strict';

/**
 * LocalStorage keys used by HelpNow.
 * All user data remains strictly on the device.
 */
const STORAGE_KEYS = {
  PROFILE: 'helpnow_profile_v1',
  CONTACTS: 'helpnow_contacts_v1',
  SETTINGS: 'helpnow_settings_v1',
  ONBOARDED: 'helpnow_onboarded_v1'
};

const MAX_CONTACTS = 5;

/**
 * Complete multilingual translations object (English, Kannada, Hindi).
 */
const translations = {
  en: {
    common: {
      back: 'Back',
      cancel: 'Cancel',
      close: 'Close',
      edit: 'Edit',
      delete: 'Delete',
      confirmTitle: 'Please Confirm',
      yesConfirm: 'Yes',
      notSpecified: 'Not specified',
      disclaimer: 'HelpNow supports but does not replace calling 112.',
      privacyNote: 'All your medical details and contacts stay strictly on this phone. Nothing is sent anywhere unless you tap Send.'
    },
    banners: {
      testModeActive: 'TEST MODE ON — Alerts are practice only',
      installPrompt: 'Add HelpNow to your Home Screen for quick access',
      installBtn: 'Install'
    },
    nav: {
      profile: 'Medical Info',
      contacts: 'Contacts',
      settings: 'Settings'
    },
    home: {
      title: 'HelpNow Home',
      sosLabel: 'SOS',
      sosSub: 'TAP FOR HELP',
      call112: 'Call 112'
    },
    sos: {
      testBadge: 'TEST MODE — NOT A REAL EMERGENCY',
      countdownTitle: 'Sending SOS Alert In',
      seconds: 'seconds',
      countdownHint: 'If you pressed by mistake, tap CANCEL below.',
      cancelBtn: 'CANCEL',
      readyTitle: 'Send Your Alert',
      gettingLocation: 'Getting your live GPS location...',
      locationFound: 'Live GPS location added to your message.',
      locationDenied: 'Location permission was denied. You can still send your alert without location.',
      locationUnavailable: 'GPS location is unavailable right now. You can still send your alert without location.',
      locationTimeout: 'GPS took too long. You can still send your alert without location.',
      locationUnsupported: 'GPS is not supported on this browser. You can send your alert without location.',
      retryLocation: 'Try GPS Again',
      messagePreviewTitle: 'Alert Message',
      sendWhatsappTo: 'Send WhatsApp to {name}',
      sendSmsTo: 'Send SMS to {name}',
      noContactsHint: 'No emergency contacts saved yet. Use Share or Call 112 below, or add contacts.',
      addContactsNow: 'Add Emergency Contacts',
      shareVia: 'Share via...',
      copyMessage: 'Copy Message',
      copiedToast: 'Alert message copied!',
      doneHome: 'Back to Home',
      voiceCountdown: 'Starting SOS alert countdown',
      voiceCancelled: 'Alert cancelled',
      voiceReady: 'SOS alert is ready. Tap WhatsApp or SMS to send.',
      voiceSent: 'SOS sent'
    },
    profile: {
      title: 'Medical Info Card',
      showToResponders: 'Show to Responders (Full Screen)',
      savedSuccess: 'Medical information saved on this device.',
      fullName: 'Full Name',
      fullNamePh: 'e.g., Ramesh Rao',
      age: 'Age',
      bloodGroup: 'Blood Group',
      selectBlood: 'Select',
      conditions: 'Medical Conditions',
      conditionsPh: 'e.g., Diabetes, High BP, Heart condition',
      allergies: 'Allergies',
      allergiesPh: 'e.g., Penicillin, Sulfa drugs, Peanuts',
      medicines: 'Current Medicines',
      medicinesPh: 'e.g., Metformin 500mg, Amlodipine 5mg',
      doctorName: 'Doctor Name',
      doctorNamePh: 'e.g., Dr. Kavita Sharma',
      doctorPhone: 'Doctor Phone',
      address: 'Home Address',
      addressPh: 'House number, street, landmark, city',
      saveBtn: 'Save Medical Info',
      voiceSaved: 'Medical information saved'
    },
    responder: {
      title: 'MEDICAL EMERGENCY ID',
      years: 'years',
      doctor: 'Doctor',
      contacts: 'Emergency Contacts',
      noInfo: 'No medical details entered yet.'
    },
    contacts: {
      title: 'Emergency Contacts',
      subtitle: 'Add up to 5 trusted family members or caregivers.',
      addBtn: '+ Add Emergency Contact',
      formAddTitle: 'New Contact',
      formEditTitle: 'Edit Contact',
      nameLabel: 'Contact Name',
      namePh: 'e.g., Priya (Daughter)',
      phoneLabel: 'Mobile Number (+91 India)',
      phoneHint: 'Enter 10-digit Indian mobile number (+91 is added automatically).',
      relationLabel: 'Relationship',
      relationPh: 'e.g., Daughter, Son, Neighbor',
      relSon: 'Son',
      relDaughter: 'Daughter',
      relSpouse: 'Spouse',
      relNeighbor: 'Neighbor',
      saveBtn: 'Save Contact',
      emptyState: 'No emergency contacts added yet.',
      limitReached: 'Maximum 5 emergency contacts allowed.',
      errNameRequired: 'Please enter the contact name.',
      errPhoneInvalid: 'Please enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).',
      confirmDelete: 'Remove {name} from emergency contacts?',
      savedToast: 'Contact saved!',
      deletedToast: 'Contact removed.'
    },
    settings: {
      title: 'Settings',
      languageTitle: 'Language',
      countdownTitle: 'SOS Countdown Length',
      countdownHint: 'Time to cancel before SOS opens.',
      testModeTitle: 'Test Mode',
      testModeHint: 'Practice sending SOS. Messages will say TEST ALERT.',
      voiceTitle: 'Voice Feedback',
      voiceHint: 'Speaks alerts aloud for reassurance.',
      testVoiceBtn: 'Test Voice',
      voiceSample: 'HelpNow voice feedback is working clearly.',
      privacyTitle: 'Your Privacy',
      rerunWizard: 'Run Setup Guide Again',
      clearData: 'Clear All Saved Data',
      confirmClear: 'Erase all saved medical info, contacts, and settings from this phone?',
      clearedToast: 'All saved data cleared.',
      on: 'ON',
      off: 'OFF'
    },
    wizard: {
      stepOf: 'Step {current} of {total}',
      step1Title: 'Welcome to HelpNow',
      step2Title: 'Add Emergency Contact',
      step2Hint: 'Add at least one person who should receive your SOS alert.',
      addContactBtn: 'Add Contact',
      step3Title: 'Try a Safe Test SOS',
      step3Hint: 'When you press the red SOS button, HelpNow waits 5 seconds so you can cancel if pressed by mistake, then prepares your location and medical info to send via WhatsApp or SMS.',
      tryTestSos: 'Try Test SOS Now',
      finishBtn: 'Finish & Go to Home',
      next: 'Next',
      skip: 'Skip Setup'
    }
  },

  kn: {
    common: {
      back: 'ಹಿಂದಕ್ಕೆ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      close: 'ಮುಚ್ಚಿ',
      edit: 'ತಿದ್ದುಪಡಿ',
      delete: 'ಅಳಿಸಿ',
      confirmTitle: 'ದಯವಿಟ್ಟು ದೃಢೀಕರಿಸಿ',
      yesConfirm: 'ಹೌದು',
      notSpecified: 'ನಮೂದಿಸಿಲ್ಲ',
      disclaimer: 'HelpNow ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಆದರೆ 112 ಕ್ಕೆ ಕರೆ ಮಾಡುವುದಕ್ಕೆ ಬದಲಿಯಲ್ಲ.',
      privacyNote: 'ನಿಮ್ಮ ಎಲ್ಲಾ ವೈದ್ಯಕೀಯ ವಿವರಗಳು ಮತ್ತು ಸಂಪರ್ಕಗಳು ಈ ಫೋನಿನಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ. ನೀವು ಕಳುಹಿಸಿ ಒತ್ತುವವರೆಗೆ ಏನೂ ಎಲ್ಲಿಯೂ ಹೋಗುವುದಿಲ್ಲ.'
    },
    banners: {
      testModeActive: 'ಪರೀಕ್ಷಾ ಮೋಡ್ ಆನ್ — ಇದು ಅಭ್ಯಾಸಕ್ಕಾಗಿ ಮಾತ್ರ',
      installPrompt: 'ತ್ವರಿತ ಬಳಕೆಗಾಗಿ HelpNow ಅನ್ನು ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ',
      installBtn: 'ಸ್ಥಾಪಿಸಿ'
    },
    nav: {
      profile: 'ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ',
      contacts: 'ಸಂಪರ್ಕಗಳು',
      settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು'
    },
    home: {
      title: 'HelpNow ಮುಖಪುಟ',
      sosLabel: 'SOS',
      sosSub: 'ಸಹಾಯಕ್ಕಾಗಿ ಒತ್ತಿರಿ',
      call112: '112 ಗೆ ಕರೆ ಮಾಡಿ'
    },
    sos: {
      testBadge: 'ಪರೀಕ್ಷಾ ಮೋಡ್ — ನಿಜವಾದ ತುರ್ತುಸ್ಥಿತಿಯಲ್ಲ',
      countdownTitle: 'SOS ಸಂದೇಶ ಸಿದ್ಧವಾಗುತ್ತಿದೆ',
      seconds: 'ಸೆಕೆಂಡುಗಳು',
      countdownHint: 'ತಪ್ಪಾಗಿ ಒತ್ತಿದ್ದರೆ ಕೆಳಗಿನ ರದ್ದುಮಾಡಿ ಬಟನ್ ಒತ್ತಿರಿ.',
      cancelBtn: 'ರದ್ದುಮಾಡಿ',
      readyTitle: 'ನಿಮ್ಮ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      gettingLocation: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ GPS ಸ್ಥಳವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
      locationFound: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಸಂದೇಶಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ.',
      locationDenied: 'ಸ್ಥಳದ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಸ್ಥಳವಿಲ್ಲದೆಯೂ ನೀವು ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
      locationUnavailable: 'ಈಗ GPS ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ. ಸ್ಥಳವಿಲ್ಲದೆಯೂ ನೀವು ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
      locationTimeout: 'GPS ತಡವಾಯಿತು. ಸ್ಥಳವಿಲ್ಲದೆಯೂ ನೀವು ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
      locationUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ GPS ಲಭ್ಯವಿಲ್ಲ. ಸ್ಥಳವಿಲ್ಲದೆಯೂ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
      retryLocation: 'ಮತ್ತೆ GPS ಪ್ರಯತ್ನಿಸಿ',
      messagePreviewTitle: 'ತುರ್ತು ಸಂದೇಶ',
      sendWhatsappTo: '{name} ಗೆ WhatsApp ಕಳುಹಿಸಿ',
      sendSmsTo: '{name} ಗೆ SMS ಕಳುಹಿಸಿ',
      noContactsHint: 'ಇನ್ನೂ ಯಾವುದೇ ತುರ್ತು ಸಂಪರ್ಕಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ. ಕೆಳಗಿನ Share ಅಥವಾ 112 ಬಳಸಿ.',
      addContactsNow: 'ತುರ್ತು ಸಂಪರ್ಕಗಳನ್ನು ಸೇರಿಸಿ',
      shareVia: 'ಇದರ ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಿ...',
      copyMessage: 'ಸಂದೇಶ ನಕಲಿಸಿ',
      copiedToast: 'ಸಂದೇಶ ನಕಲಿಸಲಾಗಿದೆ!',
      doneHome: 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
      voiceCountdown: 'SOS ಎಚ್ಚರಿಕೆ ಕೌಂಟ್‌ಡೌನ್ ಪ್ರಾರಂಭವಾಗಿದೆ',
      voiceCancelled: 'ಎಚ್ಚರಿಕೆ ರದ್ದುಗೊಂಡಿದೆ',
      voiceReady: 'SOS ಸಂದೇಶ ಸಿದ್ಧವಾಗಿದೆ. ಕಳುಹಿಸಲು WhatsApp ಅಥವಾ SMS ಒತ್ತಿರಿ.',
      voiceSent: 'SOS ಕಳುಹಿಸಲಾಗಿದೆ'
    },
    profile: {
      title: 'ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ಕಾರ್ಡ್',
      showToResponders: 'ಸಹಾಯಕರಿಗೆ ತೋರಿಸಿ (ಪೂರ್ಣ ಪರದೆ)',
      savedSuccess: 'ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯನ್ನು ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ.',
      fullName: 'ಪೂರ್ಣ ಹೆಸರು',
      fullNamePh: 'ಉದಾ: ರಮೇಶ್ ರಾವ್',
      age: 'ವಯಸ್ಸು',
      bloodGroup: 'ರಕ್ತದ ಗುಂಪು',
      selectBlood: 'ಆಯ್ಕೆಮಾಡಿ',
      conditions: 'ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು',
      conditionsPh: 'ಉದಾ: ಮಧುಮೇಹ, ರಕ್ತದೊತ್ತಡ, ಹೃದಯ ಸಮಸ್ಯೆ',
      allergies: 'ಅಲರ್ಜಿಗಳು',
      allergiesPh: 'ಉದಾ: ಪೆನಿಸಿಲಿನ್, ಕಡಲೆಕಾಯಿ',
      medicines: 'ಪ್ರಸ್ತುತ ಔಷಧಿಗಳು',
      medicinesPh: 'ಉದಾ: ಮೆಟ್‌ಫಾರ್ಮಿನ್, ಅಮ್ಲೋಡಿಪಿನ್',
      doctorName: 'ವೈದ್ಯರ ಹೆಸರು',
      doctorNamePh: 'ಉದಾ: ಡಾ. ಕವಿತಾ ಶರ್ಮಾ',
      doctorPhone: 'ವೈದ್ಯರ ಫೋನ್ ಸಂಖ್ಯೆ',
      address: 'ಮನೆಯ ವಿಳಾಸ',
      addressPh: 'ಮನೆ ಸಂಖ್ಯೆ, ಬೀದಿ, ಗುರುತು, ನಗರ',
      saveBtn: 'ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ಉಳಿಸಿ',
      voiceSaved: 'ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ಉಳಿಸಲಾಗಿದೆ'
    },
    responder: {
      title: 'ವೈದ್ಯಕೀಯ ತುರ್ತು ಗುರುತು',
      years: 'ವರ್ಷಗಳು',
      doctor: 'ವೈದ್ಯರು',
      contacts: 'ತುರ್ತು ಸಂಪರ್ಕಗಳು',
      noInfo: 'ಇನ್ನೂ ಯಾವುದೇ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ ನಮೂದಿಸಿಲ್ಲ.'
    },
    contacts: {
      title: 'ತುರ್ತು ಸಂಪರ್ಕಗಳು',
      subtitle: 'ಗರಿಷ್ಠ 5 ನಂಬಿಕಸ್ಥ ಕುಟುಂಬ ಸದಸ್ಯರು ಅಥವಾ ಸಹಾಯಕರನ್ನು ಸೇರಿಸಿ.',
      addBtn: '+ ತುರ್ತು ಸಂಪರ್ಕ ಸೇರಿಸಿ',
      formAddTitle: 'ಹೊಸ ಸಂಪರ್ಕ',
      formEditTitle: 'ಸಂಪರ್ಕ ತಿದ್ದುಪಡಿ',
      nameLabel: 'ಸಂಪರ್ಕದ ಹೆಸರು',
      namePh: 'ಉದಾ: ಪ್ರಿಯಾ (ಮಗಳು)',
      phoneLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ (+91 ಭಾರತ)',
      phoneHint: '10 ಅಂಕಿಯ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (+91 ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸೇರುತ್ತದೆ).',
      relationLabel: 'ಸಂಬಂಧ',
      relationPh: 'ಉದಾ: ಮಗಳು, ಮಗ, ನೆರೆಯವರು',
      relSon: 'ಮಗ',
      relDaughter: 'ಮಗಳು',
      relSpouse: 'ಸಂಗಾತಿ',
      relNeighbor: 'ನೆರೆಯವರು',
      saveBtn: 'ಸಂಪರ್ಕ ಉಳಿಸಿ',
      emptyState: 'ಇನ್ನೂ ಯಾವುದೇ ತುರ್ತು ಸಂಪರ್ಕಗಳನ್ನು ಸೇರಿಸಿಲ್ಲ.',
      limitReached: 'ಗರಿಷ್ಠ 5 ತುರ್ತು ಸಂಪರ್ಕಗಳಿಗೆ ಮಾತ್ರ ಅವಕಾಶವಿದೆ.',
      errNameRequired: 'ದಯವಿಟ್ಟು ಸಂಪರ್ಕದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      errPhoneInvalid: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10 ಅಂಕಿಯ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (6, 7, 8, ಅಥವಾ 9 ರಿಂದ ಪ್ರಾರಂಭವಾಗಬೇಕು).',
      confirmDelete: '{name} ಅವರನ್ನು ತುರ್ತು ಸಂಪರ್ಕಗಳಿಂದ ತೆಗೆದುಹಾಕಬೇಕೇ?',
      savedToast: 'ಸಂಪರ್ಕ ಉಳಿಸಲಾಗಿದೆ!',
      deletedToast: 'ಸಂಪರ್ಕ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.'
    },
    settings: {
      title: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      languageTitle: 'ಭಾಷೆ',
      countdownTitle: 'SOS ಕೌಂಟ್‌ಡೌನ್ ಸಮಯ',
      countdownHint: 'SOS ತೆರೆಯುವ ಮೊದಲು ರದ್ದುಮಾಡಲು ಇರುವ ಸಮಯ.',
      testModeTitle: 'ಪರೀಕ್ಷಾ ಮೋಡ್',
      testModeHint: 'SOS ಕಳುಹಿಸುವುದನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ.',
      voiceTitle: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ',
      voiceHint: 'ಭರವಸೆಗಾಗಿ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಜೋರಾಗಿ ಓದುತ್ತದೆ.',
      testVoiceBtn: 'ಧ್ವನಿ ಪರೀಕ್ಷಿಸಿ',
      voiceSample: 'HelpNow ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ.',
      privacyTitle: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆ',
      rerunWizard: 'ಮಾರ್ಗದರ್ಶಿ ಸೆಟಪ್ ಮತ್ತೆ ತೆರೆಯಿರಿ',
      clearData: 'ಉಳಿಸಿದ ಎಲ್ಲಾ ಮಾಹಿತಿ ಅಳಿಸಿ',
      confirmClear: 'ಈ ಫೋನಿನಲ್ಲಿ ಉಳಿಸಲಾದ ಎಲ್ಲಾ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ, ಸಂಪರ್ಕಗಳು ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಅಳಿಸಬೇಕೇ?',
      clearedToast: 'ಎಲ್ಲಾ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸಲಾಗಿದೆ.',
      on: 'ಆನ್',
      off: 'ಆಫ್'
    },
    wizard: {
      stepOf: 'ಹಂತ {current} / {total}',
      step1Title: 'HelpNow ಗೆ ಸ್ವಾಗತ',
      step2Title: 'ತುರ್ತು ಸಂಪರ್ಕ ಸೇರಿಸಿ',
      step2Hint: 'ನಿಮ್ಮ SOS ಎಚ್ಚರಿಕೆಯನ್ನು ಪಡೆಯುವ ಕನಿಷ್ಠ ಒಬ್ಬರನ್ನು ಸೇರಿಸಿ.',
      addContactBtn: 'ಸಂಪರ್ಕ ಸೇರಿಸಿ',
      step3Title: 'ಸುರಕ್ಷಿತ ಪರೀಕ್ಷಾ SOS ಪ್ರಯತ್ನಿಸಿ',
      step3Hint: 'ನೀವು ಕೆಂಪು SOS ಬಟನ್ ಒತ್ತಿದಾಗ, ತಪ್ಪಾಗಿ ಒತ್ತಿದ್ದರೆ ರದ್ದುಮಾಡಲು 5 ಸೆಕೆಂಡ್ ಸಮಯ ಸಿಗುತ್ತದೆ. ನಂತರ ನಿಮ್ಮ ಸ್ಥಳ ಮತ್ತು ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯನ್ನು WhatsApp ಅಥವಾ SMS ಮೂಲಕ ಕಳುಹಿಸಲು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.',
      tryTestSos: 'ಈಗ ಪರೀಕ್ಷಾ SOS ಪ್ರಯತ್ನಿಸಿ',
      finishBtn: 'ಮುಗಿಸಿ ಮತ್ತು ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
      next: 'ಮುಂದೆ',
      skip: 'ಸೆಟಪ್ ಬಿಟ್ಟುಬಿಡಿ'
    }
  },

  hi: {
    common: {
      back: 'वापस',
      cancel: 'रद्द करें',
      close: 'बंद करें',
      edit: 'बदलें',
      delete: 'हटाएं',
      confirmTitle: 'कृपया पुष्टि करें',
      yesConfirm: 'हाँ',
      notSpecified: 'दर्ज नहीं है',
      disclaimer: 'HelpNow मदद करता है, लेकिन 112 पर कॉल करने का विकल्प नहीं है।',
      privacyNote: 'आपकी सभी स्वास्थ्य जानकारी और संपर्क केवल इसी फोन में रहते हैं। जब तक आप भेजें न दबाएं, कुछ भी बाहर नहीं जाता।'
    },
    banners: {
      testModeActive: 'टेस्ट मोड चालू — यह केवल अभ्यास के लिए है',
      installPrompt: 'आसान उपयोग के लिए HelpNow को होम स्क्रीन पर जोड़ें',
      installBtn: 'इंस्टॉल करें'
    },
    nav: {
      profile: 'स्वास्थ्य कार्ड',
      contacts: 'संपर्क',
      settings: 'सेटिंग्स'
    },
    home: {
      title: 'HelpNow होम',
      sosLabel: 'SOS',
      sosSub: 'मदद के लिए दबाएं',
      call112: '112 पर कॉल करें'
    },
    sos: {
      testBadge: 'टेस्ट मोड — यह असली आपातकाल नहीं है',
      countdownTitle: 'SOS संदेश तैयार हो रहा है',
      seconds: 'सेकंड',
      countdownHint: 'यदि गलती से दब गया हो तो नीचे रद्द करें दबाएं।',
      cancelBtn: 'रद्द करें',
      readyTitle: 'अपना संदेश भेजें',
      gettingLocation: 'आपका लाइव GPS स्थान प्राप्त किया जा रहा है...',
      locationFound: 'आपका लाइव स्थान संदेश में जोड़ दिया गया है।',
      locationDenied: 'लोकेशन की अनुमति नहीं मिली। आप बिना लोकेशन के भी संदेश भेज सकते हैं।',
      locationUnavailable: 'अभी GPS लोकेशन उपलब्ध नहीं है। आप बिना लोकेशन के भी संदेश भेज सकते हैं।',
      locationTimeout: 'GPS में अधिक समय लगा। आप बिना लोकेशन के भी संदेश भेज सकते हैं।',
      locationUnsupported: 'इस ब्राउज़र में GPS उपलब्ध नहीं है। आप बिना लोकेशन के संदेश भेज सकते हैं।',
      retryLocation: 'GPS फिर से आज़माएं',
      messagePreviewTitle: 'आपातकालीन संदेश',
      sendWhatsappTo: '{name} को WhatsApp भेजें',
      sendSmsTo: '{name} को SMS भेजें',
      noContactsHint: 'अभी कोई आपातकालीन संपर्क नहीं जुड़ा है। नीचे Share या 112 का उपयोग करें।',
      addContactsNow: 'आपातकालीन संपर्क जोड़ें',
      shareVia: 'इसके द्वारा भेजें...',
      copyMessage: 'संदेश कॉपी करें',
      copiedToast: 'संदेश कॉपी हो गया!',
      doneHome: 'होम पर वापस जाएं',
      voiceCountdown: 'SOS अलर्ट काउंटडाउन शुरू हो रहा है',
      voiceCancelled: 'अलर्ट रद्द कर दिया गया',
      voiceReady: 'SOS संदेश तैयार है। भेजने के लिए WhatsApp या SMS दबाएं।',
      voiceSent: 'SOS भेज दिया गया है'
    },
    profile: {
      title: 'स्वास्थ्य जानकारी कार्ड',
      showToResponders: 'मददगार को दिखाएं (पूरी स्क्रीन)',
      savedSuccess: 'स्वास्थ्य जानकारी इस फोन में सहेजी गई।',
      fullName: 'पूरा नाम',
      fullNamePh: 'उदा: रमेश राव',
      age: 'उम्र',
      bloodGroup: 'ब्लड ग्रुप',
      selectBlood: 'चुनें',
      conditions: 'बीमारियाँ / स्वास्थ्य स्थिति',
      conditionsPh: 'उदा: शुगर, हाई बीपी, हृदय रोग',
      allergies: 'एलर्जी',
      allergiesPh: 'उदा: पेनिसिलिन, मूंगफली',
      medicines: 'वर्तमान दवाइयाँ',
      medicinesPh: 'उदा: मेटफॉर्मिन 500mg, अम्लोडिपाइन',
      doctorName: 'डॉक्टर का नाम',
      doctorNamePh: 'उदा: डॉ. कविता शर्मा',
      doctorPhone: 'डॉक्टर का फोन नंबर',
      address: 'घर का पता',
      addressPh: 'मकान नंबर, गली, लैंडमार्क, शहर',
      saveBtn: 'स्वास्थ्य जानकारी सहेजें',
      voiceSaved: 'स्वास्थ्य जानकारी सहेजी गई'
    },
    responder: {
      title: 'आपातकालीन स्वास्थ्य पहचान',
      years: 'वर्ष',
      doctor: 'डॉक्टर',
      contacts: 'आपातकालीन संपर्क',
      noInfo: 'अभी तक कोई स्वास्थ्य जानकारी दर्ज नहीं की गई है।'
    },
    contacts: {
      title: 'आपातकालीन संपर्क',
      subtitle: 'अधिकतम 5 विश्वसनीय परिवार के सदस्यों या देखभाल करने वालों को जोड़ें।',
      addBtn: '+ आपातकालीन संपर्क जोड़ें',
      formAddTitle: 'नया संपर्क',
      formEditTitle: 'संपर्क बदलें',
      nameLabel: 'संपर्क का नाम',
      namePh: 'उदा: प्रिया (बेटी)',
      phoneLabel: 'मोबाइल नंबर (+91 भारत)',
      phoneHint: '10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (+91 अपने आप जुड़ जाएगा)।',
      relationLabel: 'रिश्ता',
      relationPh: 'उदा: बेटी, बेटा, पड़ोसी',
      relSon: 'बेटा',
      relDaughter: 'बेटी',
      relSpouse: 'जीवनसाथी',
      relNeighbor: 'पड़ोसी',
      saveBtn: 'संपर्क सहेजें',
      emptyState: 'अभी तक कोई आपातकालीन संपर्क नहीं जोड़ा गया है।',
      limitReached: 'अधिकतम 5 आपातकालीन संपर्क ही जोड़े जा सकते हैं।',
      errNameRequired: 'कृपया संपर्क का नाम दर्ज करें।',
      errPhoneInvalid: 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें (6, 7, 8, या 9 से शुरू)।',
      confirmDelete: 'क्या आप {name} को आपातकालीन संपर्क से हटाना चाहते हैं?',
      savedToast: 'संपर्क सहेजा गया!',
      deletedToast: 'संपर्क हटा दिया गया।'
    },
    settings: {
      title: 'सेटिंग्स',
      languageTitle: 'भाषा',
      countdownTitle: 'SOS काउंटडाउन समय',
      countdownHint: 'SOS खुलने से पहले रद्द करने का समय।',
      testModeTitle: 'टेस्ट मोड',
      testModeHint: 'सुरक्षित रूप से SOS का अभ्यास करें। संदेश पर TEST ALERT लिखा होगा।',
      voiceTitle: 'आवाज़ से सूचना',
      voiceHint: 'आश्वासन के लिए संदेश जोर से बोलता है।',
      testVoiceBtn: 'आवाज़ जांचें',
      voiceSample: 'HelpNow की आवाज़ सुविधा सही से काम कर रही है।',
      privacyTitle: 'आपकी गोपनीयता',
      rerunWizard: 'सेटअप गाइड फिर से चलाएं',
      clearData: 'सभी सहेजा गया डेटा मिटाएं',
      confirmClear: 'इस फोन से सभी स्वास्थ्य जानकारी, संपर्क और सेटिंग्स मिटा दें?',
      clearedToast: 'सभी डेटा मिटा दिया गया।',
      on: 'चालू',
      off: 'बंद'
    },
    wizard: {
      stepOf: 'चरण {current} / {total}',
      step1Title: 'HelpNow में आपका स्वागत है',
      step2Title: 'आपातकालीन संपर्क जोड़ें',
      step2Hint: 'कम से कम एक व्यक्ति को जोड़ें जिसे आपका SOS अलर्ट मिले।',
      addContactBtn: 'संपर्क जोड़ें',
      step3Title: 'सुरक्षित टेस्ट SOS आज़माएं',
      step3Hint: 'लाल SOS बटन दबाने पर, गलती से दबने पर रद्द करने के लिए 5 सेकंड का समय मिलता है, फिर आपकी लोकेशन और स्वास्थ्य जानकारी WhatsApp या SMS से भेजने के लिए तैयार होती है।',
      tryTestSos: 'अभी टेस्ट SOS आज़माएं',
      finishBtn: 'पूरा करें और होम पर जाएं',
      next: 'आगे बढ़ें',
      skip: 'सेटअप छोड़ें'
    }
  }
};

/* ==================== APPLICATION STATE ==================== */
const DEFAULT_PROFILE = {
  fullName: '',
  age: '',
  bloodGroup: '',
  conditions: '',
  allergies: '',
  medicines: '',
  doctorName: '',
  doctorPhone: '',
  address: ''
};

const DEFAULT_SETTINGS = {
  language: 'en',
  countdownSeconds: 5,
  testMode: false,
  voiceEnabled: true
};

const state = {
  profile: { ...DEFAULT_PROFILE },
  contacts: [],
  settings: { ...DEFAULT_SETTINGS },
  currentScreen: 'home',
  countdownTimer: null,
  countdownRemaining: 5,
  wizardStep: 1,
  isWizardTest: false,
  sosLocation: {
    status: 'idle', // idle | loading | found | error
    lat: null,
    lng: null,
    errorKey: null
  },
  deferredInstallPrompt: null,
  confirmCallback: null
};

/* ==================== STORAGE HELPERS ==================== */
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Failed to read from localStorage:', key, err);
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to save to localStorage:', key, err);
  }
}

function loadAppData() {
  const savedProfile = loadFromStorage(STORAGE_KEYS.PROFILE, {});
  state.profile = { ...DEFAULT_PROFILE, ...savedProfile };

  const savedContacts = loadFromStorage(STORAGE_KEYS.CONTACTS, []);
  state.contacts = Array.isArray(savedContacts) ? savedContacts.slice(0, MAX_CONTACTS) : [];

  const savedSettings = loadFromStorage(STORAGE_KEYS.SETTINGS, {});
  state.settings = { ...DEFAULT_SETTINGS, ...savedSettings };

  if (!translations[state.settings.language]) {
    state.settings.language = 'en';
  }
}

/* ==================== TRANSLATION HELPERS ==================== */
function t(path, vars = {}) {
  const lang = state.settings.language || 'en';
  const parts = path.split('.');
  let val = translations[lang];
  for (const p of parts) {
    val = val && val[p];
  }
  if (typeof val !== 'string') {
    let fallbackVal = translations.en;
    for (const p of parts) {
      fallbackVal = fallbackVal && fallbackVal[p];
    }
    val = typeof fallbackVal === 'string' ? fallbackVal : path;
  }
  return val.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
}

function applyTranslations() {
  const lang = state.settings.language || 'en';
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });

  // Update header language pills
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Update settings language pills
  document.querySelectorAll('[data-setting-lang]').forEach((btn) => {
    const isActive = btn.getAttribute('data-setting-lang') === lang;
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Refresh dynamic views that depend on language
  renderSettingsState();
  renderContactsList();
  renderWizardContacts();
  updateWizardStepLabel();
  if (state.currentScreen === 'sos-send') {
    renderSosSendScreen();
  }
  if (state.currentScreen === 'responder') {
    renderResponderView();
  }
}

/* ==================== VOICE & ANNOUNCEMENTS ==================== */
function announceScreenReader(text) {
  const el = document.getElementById('sr-announcer');
  if (!el) return;
  el.textContent = '';
  setTimeout(() => {
    el.textContent = text;
  }, 40);
}

function speak(text) {
  if (!state.settings.voiceEnabled || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = {
      en: 'en-IN',
      kn: 'kn-IN',
      hi: 'hi-IN'
    };
    utterance.lang = langMap[state.settings.language] || 'en-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Speech synthesis unavailable:', err);
  }
}

let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

/* ==================== PHONE VALIDATION (+91 INDIA DEFAULT) ==================== */
/**
 * Normalizes and validates Indian mobile numbers.
 * Accepts 10 digits (6-9 start), or with 0 / 91 / +91 prefix.
 * Returns { valid: true, normalized: '+91XXXXXXXXXX', digits10: 'XXXXXXXXXX' } or { valid: false }.
 */
function validateIndianPhone(rawInput) {
  const cleaned = String(rawInput || '').replace(/[\s\-()]/g, '');
  let digits = cleaned;

  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return { valid: false, normalized: '', digits10: '' };
  }

  return {
    valid: true,
    normalized: `+91${digits}`,
    digits10: digits
  };
}

function formatIndianPhoneDisplay(normalized) {
  if (typeof normalized === 'string' && normalized.startsWith('+91') && normalized.length === 13) {
    return `+91 ${normalized.slice(3, 8)} ${normalized.slice(8)}`;
  }
  return normalized || '';
}

/* ==================== NAVIGATION ==================== */
const SCREEN_IDS = [
  'home',
  'sos-countdown',
  'sos-send',
  'profile',
  'responder',
  'contacts',
  'settings',
  'onboarding'
];

function showScreen(name) {
  state.currentScreen = name;
  SCREEN_IDS.forEach((id) => {
    const el = document.getElementById(`screen-${id}`);
    if (el) {
      el.classList.toggle('hidden', id !== name);
    }
  });

  // Show header back button on sub-screens (not home, countdown, or onboarding)
  const showBack = ['profile', 'contacts', 'settings', 'sos-send', 'responder'].includes(name);
  const backBtn = document.getElementById('btn-header-back');
  const brandWrap = document.getElementById('brand-title-wrap');
  if (backBtn && brandWrap) {
    backBtn.classList.toggle('hidden', !showBack);
    brandWrap.classList.toggle('hidden', showBack);
  }

  if (name === 'profile') {
    populateProfileForm();
  } else if (name === 'contacts') {
    hideContactForm();
    renderContactsList();
  } else if (name === 'settings') {
    renderSettingsState();
  } else if (name === 'responder') {
    renderResponderView();
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
  const mainEl = document.getElementById('main-content');
  if (mainEl) {
    mainEl.focus();
  }
}

/* ==================== SOS FLOW ==================== */
function isTestAlertActive() {
  return Boolean(state.settings.testMode || state.isWizardTest);
}

function startSosFlow(fromWizard = false) {
  state.isWizardTest = Boolean(fromWizard);
  clearSosCountdown();

  const totalSec = Number(state.settings.countdownSeconds) || 5;
  state.countdownRemaining = totalSec;

  const testBadge = document.getElementById('countdown-test-badge');
  if (testBadge) {
    testBadge.classList.toggle('hidden', !isTestAlertActive());
  }

  updateCountdownUI();
  showScreen('sos-countdown');
  speak(t('sos.voiceCountdown'));
  announceScreenReader(`${t('sos.countdownTitle')} ${state.countdownRemaining} ${t('sos.seconds')}`);

  state.countdownTimer = setInterval(() => {
    state.countdownRemaining -= 1;
    if (state.countdownRemaining <= 0) {
      clearSosCountdown();
      proceedAfterCountdown();
    } else {
      updateCountdownUI();
    }
  }, 1000);
}

function updateCountdownUI() {
  const numEl = document.getElementById('countdown-number');
  if (numEl) {
    numEl.textContent = String(state.countdownRemaining);
  }
}

function clearSosCountdown() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
}

function cancelSosFlow() {
  clearSosCountdown();
  speak(t('sos.voiceCancelled'));
  announceScreenReader(t('sos.voiceCancelled'));

  if (state.isWizardTest) {
    state.isWizardTest = false;
    showScreen('onboarding');
    setWizardStep(3);
  } else {
    showScreen('home');
  }
}

function proceedAfterCountdown() {
  state.sosLocation = {
    status: 'loading',
    lat: null,
    lng: null,
    errorKey: null
  };

  showScreen('sos-send');
  renderSosSendScreen();
  speak(t('sos.voiceReady'));
  fetchHighAccuracyLocation();
}

function fetchHighAccuracyLocation() {
  if (!('geolocation' in navigator)) {
    state.sosLocation = {
      status: 'error',
      lat: null,
      lng: null,
      errorKey: 'sos.locationUnsupported'
    };
    renderSosSendScreen();
    return;
  }

  state.sosLocation.status = 'loading';
  state.sosLocation.errorKey = null;
  renderLocationStatusBox();

  navigator.geolocation.getCurrentPosition(
    (position) => {
      state.sosLocation = {
        status: 'found',
        lat: position.coords.latitude.toFixed(6),
        lng: position.coords.longitude.toFixed(6),
        errorKey: null
      };
      renderSosSendScreen();
    },
    (error) => {
      let errorKey = 'sos.locationUnavailable';
      if (error && error.code === error.PERMISSION_DENIED) {
        errorKey = 'sos.locationDenied';
      } else if (error && error.code === error.TIMEOUT) {
        errorKey = 'sos.locationTimeout';
      }
      state.sosLocation = {
        status: 'error',
        lat: null,
        lng: null,
        errorKey
      };
      renderSosSendScreen();
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
}

function composeSosMessage() {
  const name = state.profile.fullName.trim() || 'User';
  const bloodGroup = state.profile.bloodGroup.trim() || 'Not specified';
  const conditions = state.profile.conditions.trim() || 'None listed';
  const medicines = state.profile.medicines.trim() || 'None listed';

  let locationPart = 'Unavailable';
  if (state.sosLocation.status === 'found' && state.sosLocation.lat && state.sosLocation.lng) {
    locationPart = `https://maps.google.com/?q=${state.sosLocation.lat},${state.sosLocation.lng}`;
  } else if (state.sosLocation.status === 'loading') {
    locationPart = 'Fetching GPS...';
  }

  const baseMessage = `EMERGENCY! ${name} needs help. Location: ${locationPart}. Blood group: ${bloodGroup}. Conditions: ${conditions}. Medicines: ${medicines}.`;

  if (isTestAlertActive()) {
    return `[TEST ALERT - NOT A REAL EMERGENCY] ${baseMessage}`;
  }
  return baseMessage;
}

function renderLocationStatusBox() {
  const box = document.getElementById('location-status-box');
  const textEl = document.getElementById('location-status-text');
  const errActions = document.getElementById('location-error-actions');
  if (!box || !textEl || !errActions) return;

  box.classList.remove('status-loading', 'status-success', 'status-error');

  if (state.sosLocation.status === 'loading') {
    box.classList.add('status-loading');
    textEl.textContent = t('sos.gettingLocation');
    errActions.classList.add('hidden');
  } else if (state.sosLocation.status === 'found') {
    box.classList.add('status-success');
    textEl.textContent = t('sos.locationFound');
    errActions.classList.add('hidden');
  } else {
    box.classList.add('status-error');
    textEl.textContent = t(state.sosLocation.errorKey || 'sos.locationUnavailable');
    errActions.classList.remove('hidden');
  }
}

function renderSosSendScreen() {
  const testBadge = document.getElementById('sos-send-test-badge');
  if (testBadge) {
    testBadge.classList.toggle('hidden', !isTestAlertActive());
  }

  renderLocationStatusBox();

  const message = composeSosMessage();
  const previewEl = document.getElementById('sos-message-preview');
  if (previewEl) {
    previewEl.textContent = message;
  }

  const contactsContainer = document.getElementById('sos-contacts-actions');
  const noContactsEl = document.getElementById('sos-no-contacts');
  if (contactsContainer && noContactsEl) {
    contactsContainer.innerHTML = '';

    if (state.contacts.length === 0) {
      noContactsEl.classList.remove('hidden');
    } else {
      noContactsEl.classList.add('hidden');
      const encodedMsg = encodeURIComponent(message);

      state.contacts.forEach((contact) => {
        const group = document.createElement('div');
        group.className = 'contact-send-group';

        const header = document.createElement('div');
        header.className = 'contact-send-header';
        header.textContent = contact.relation
          ? `${contact.name} (${contact.relation})`
          : contact.name;
        group.appendChild(header);

        // WhatsApp button
        const waDigits = contact.phone.replace(/^\+/, '');
        const waLink = document.createElement('a');
        waLink.className = 'btn btn-whatsapp';
        waLink.href = `https://wa.me/${waDigits}?text=${encodedMsg}`;
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.textContent = t('sos.sendWhatsappTo', { name: contact.name });
        waLink.addEventListener('click', () => speak(t('sos.voiceSent')));
        group.appendChild(waLink);

        // SMS button
        const smsLink = document.createElement('a');
        smsLink.className = 'btn btn-sms';
        smsLink.href = `sms:${contact.phone}?body=${encodedMsg}`;
        smsLink.textContent = t('sos.sendSmsTo', { name: contact.name });
        smsLink.addEventListener('click', () => speak(t('sos.voiceSent')));
        group.appendChild(smsLink);

        contactsContainer.appendChild(group);
      });
    }
  }

  // Show Web Share button only when supported
  const shareBtn = document.getElementById('btn-web-share');
  if (shareBtn) {
    shareBtn.classList.toggle('hidden', typeof navigator.share !== 'function');
  }
}

/* ==================== MEDICAL INFO CARD & RESPONDER VIEW ==================== */
function populateProfileForm() {
  const fields = [
    'fullName',
    'age',
    'bloodGroup',
    'conditions',
    'allergies',
    'medicines',
    'doctorName',
    'doctorPhone',
    'address'
  ];
  fields.forEach((field) => {
    const el = document.getElementById(`med-${field}`);
    if (el) {
      el.value = state.profile[field] || '';
    }
  });
}

function handleProfileSave(event) {
  event.preventDefault();
  const form = event.target;
  state.profile = {
    fullName: form.fullName.value.trim(),
    age: form.age.value.trim(),
    bloodGroup: form.bloodGroup.value.trim(),
    conditions: form.conditions.value.trim(),
    allergies: form.allergies.value.trim(),
    medicines: form.medicines.value.trim(),
    doctorName: form.doctorName.value.trim(),
    doctorPhone: form.doctorPhone.value.trim(),
    address: form.address.value.trim()
  };

  saveToStorage(STORAGE_KEYS.PROFILE, state.profile);

  const banner = document.getElementById('profile-saved-banner');
  if (banner) {
    banner.classList.remove('hidden');
    setTimeout(() => banner.classList.add('hidden'), 4000);
  }
  speak(t('profile.voiceSaved'));
  announceScreenReader(t('profile.savedSuccess'));
}

function appendResponderRow(container, label, value, highlight = false, telHref = null) {
  const row = document.createElement('div');
  row.className = highlight ? 'responder-field responder-field-highlight' : 'responder-field';

  const lbl = document.createElement('span');
  lbl.className = 'responder-label';
  lbl.textContent = label;
  row.appendChild(lbl);

  if (telHref) {
    const link = document.createElement('a');
    link.className = 'btn btn-call-112 mt-xs';
    link.href = `tel:${telHref}`;
    link.textContent = `📞 ${value}`;
    row.appendChild(link);
  } else {
    const val = document.createElement('span');
    val.className = 'responder-value';
    val.textContent = value;
    row.appendChild(val);
  }

  container.appendChild(row);
}

function renderResponderView() {
  const container = document.getElementById('responder-content');
  if (!container) return;
  container.innerHTML = '';

  const p = state.profile;
  const hasAny = Object.values(p).some((v) => String(v).trim() !== '');

  if (!hasAny && state.contacts.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'card';
    empty.textContent = t('responder.noInfo');
    container.appendChild(empty);
    return;
  }

  appendResponderRow(container, t('profile.fullName'), p.fullName || t('common.notSpecified'), true);
  if (p.age) {
    appendResponderRow(container, t('profile.age'), `${p.age} ${t('responder.years')}`);
  }
  appendResponderRow(container, t('profile.bloodGroup'), p.bloodGroup || t('common.notSpecified'), true);
  appendResponderRow(container, t('profile.conditions'), p.conditions || t('common.notSpecified'));
  appendResponderRow(container, t('profile.allergies'), p.allergies || t('common.notSpecified'), Boolean(p.allergies));
  appendResponderRow(container, t('profile.medicines'), p.medicines || t('common.notSpecified'));

  if (p.doctorName || p.doctorPhone) {
    const docText = [p.doctorName, p.doctorPhone].filter(Boolean).join(' — ');
    appendResponderRow(container, t('responder.doctor'), docText, false, p.doctorPhone || null);
  }

  if (p.address) {
    appendResponderRow(container, t('profile.address'), p.address);
  }

  if (state.contacts.length > 0) {
    const heading = document.createElement('h2');
    heading.className = 'card-heading mt-sm';
    heading.textContent = t('responder.contacts');
    container.appendChild(heading);

    state.contacts.forEach((c) => {
      const label = c.relation ? `${c.name} (${c.relation})` : c.name;
      appendResponderRow(container, label, formatIndianPhoneDisplay(c.phone), false, c.phone);
    });
  }
}

/* ==================== EMERGENCY CONTACTS CRUD ==================== */
function renderContactsList() {
  const badge = document.getElementById('contacts-count-badge');
  if (badge) {
    badge.textContent = `${state.contacts.length} / ${MAX_CONTACTS}`;
  }

  const addBtn = document.getElementById('btn-show-add-contact');
  if (addBtn) {
    addBtn.disabled = state.contacts.length >= MAX_CONTACTS;
    addBtn.classList.toggle('hidden', state.contacts.length >= MAX_CONTACTS);
  }

  const list = document.getElementById('contacts-list');
  if (!list) return;
  list.innerHTML = '';

  if (state.contacts.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'card helper-text';
    empty.textContent = t('contacts.emptyState');
    list.appendChild(empty);
    return;
  }

  state.contacts.forEach((contact) => {
    const card = document.createElement('div');
    card.className = 'contact-card';

    const nameEl = document.createElement('h2');
    nameEl.className = 'contact-card-name';
    nameEl.textContent = contact.name;
    card.appendChild(nameEl);

    const metaEl = document.createElement('p');
    metaEl.className = 'contact-card-meta';
    metaEl.textContent = contact.relation
      ? `${contact.relation} • ${formatIndianPhoneDisplay(contact.phone)}`
      : formatIndianPhoneDisplay(contact.phone);
    card.appendChild(metaEl);

    const actions = document.createElement('div');
    actions.className = 'form-actions-2';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-secondary';
    editBtn.textContent = t('common.edit');
    editBtn.addEventListener('click', () => openEditContactForm(contact));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger-outline';
    delBtn.textContent = t('common.delete');
    delBtn.addEventListener('click', () => {
      openConfirmModal(t('contacts.confirmDelete', { name: contact.name }), () => {
        state.contacts = state.contacts.filter((c) => c.id !== contact.id);
        saveToStorage(STORAGE_KEYS.CONTACTS, state.contacts);
        renderContactsList();
        renderWizardContacts();
        showToast(t('contacts.deletedToast'));
      });
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    card.appendChild(actions);
    list.appendChild(card);
  });
}

function openAddContactForm() {
  if (state.contacts.length >= MAX_CONTACTS) {
    showToast(t('contacts.limitReached'));
    return;
  }
  document.getElementById('contact-edit-id').value = '';
  document.getElementById('contact-name').value = '';
  document.getElementById('contact-phone').value = '';
  document.getElementById('contact-relation').value = '';
  document.getElementById('contact-form-title').textContent = t('contacts.formAddTitle');
  document.getElementById('contact-form-error').classList.add('hidden');
  document.getElementById('contact-form').classList.remove('hidden');
  document.getElementById('contact-name').focus();
}

function openEditContactForm(contact) {
  document.getElementById('contact-edit-id').value = contact.id;
  document.getElementById('contact-name').value = contact.name;
  document.getElementById('contact-phone').value = contact.phone;
  document.getElementById('contact-relation').value = contact.relation || '';
  document.getElementById('contact-form-title').textContent = t('contacts.formEditTitle');
  document.getElementById('contact-form-error').classList.add('hidden');
  document.getElementById('contact-form').classList.remove('hidden');
  document.getElementById('contact-name').focus();
}

function hideContactForm() {
  const form = document.getElementById('contact-form');
  if (form) form.classList.add('hidden');
}

function handleSaveContact(event) {
  event.preventDefault();
  const editId = document.getElementById('contact-edit-id').value.trim();
  const name = document.getElementById('contact-name').value.trim();
  const rawPhone = document.getElementById('contact-phone').value.trim();
  const relation = document.getElementById('contact-relation').value.trim();

  const errBox = document.getElementById('contact-form-error');
  const errText = document.getElementById('contact-form-error-text');

  if (!name) {
    errText.textContent = t('contacts.errNameRequired');
    errBox.classList.remove('hidden');
    return;
  }

  const phoneCheck = validateIndianPhone(rawPhone);
  if (!phoneCheck.valid) {
    errText.textContent = t('contacts.errPhoneInvalid');
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');

  if (editId) {
    state.contacts = state.contacts.map((c) =>
      c.id === editId ? { ...c, name, phone: phoneCheck.normalized, relation } : c
    );
  } else {
    if (state.contacts.length >= MAX_CONTACTS) {
      showToast(t('contacts.limitReached'));
      return;
    }
    state.contacts.push({
      id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      phone: phoneCheck.normalized,
      relation
    });
  }

  saveToStorage(STORAGE_KEYS.CONTACTS, state.contacts);
  hideContactForm();
  renderContactsList();
  showToast(t('contacts.savedToast'));
}

/* ==================== SETTINGS ==================== */
function renderSettingsState() {
  // Language buttons
  document.querySelectorAll('[data-setting-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-setting-lang') === state.settings.language));
  });

  // Countdown buttons
  document.querySelectorAll('[data-countdown]').forEach((btn) => {
    const sec = Number(btn.getAttribute('data-countdown'));
    btn.setAttribute('aria-pressed', String(sec === Number(state.settings.countdownSeconds)));
  });

  // Test mode toggle + persistent banner
  const testBtn = document.getElementById('btn-toggle-test-mode');
  if (testBtn) {
    testBtn.setAttribute('aria-pressed', String(state.settings.testMode));
    testBtn.textContent = state.settings.testMode ? t('settings.on') : t('settings.off');
  }
  const testBanner = document.getElementById('test-mode-banner');
  if (testBanner) {
    testBanner.classList.toggle('hidden', !state.settings.testMode);
  }

  // Voice toggle
  const voiceBtn = document.getElementById('btn-toggle-voice');
  if (voiceBtn) {
    voiceBtn.setAttribute('aria-pressed', String(state.settings.voiceEnabled));
    voiceBtn.textContent = state.settings.voiceEnabled ? t('settings.on') : t('settings.off');
  }
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  state.settings.language = lang;
  saveToStorage(STORAGE_KEYS.SETTINGS, state.settings);
  applyTranslations();
}

/* ==================== ONBOARDING WIZARD (3 STEPS) ==================== */
function startOnboardingWizard() {
  state.wizardStep = 1;
  document.getElementById('wiz-fullName').value = state.profile.fullName || '';
  document.getElementById('wiz-age').value = state.profile.age || '';
  document.getElementById('wiz-bloodGroup').value = state.profile.bloodGroup || '';
  document.getElementById('wiz-conditions').value = state.profile.conditions || '';
  renderWizardContacts();
  setWizardStep(1);
  showScreen('onboarding');
}

function setWizardStep(step) {
  state.wizardStep = step;
  [1, 2, 3].forEach((n) => {
    const el = document.getElementById(`wizard-step-${n}`);
    if (el) el.classList.toggle('hidden', n !== step);
  });
  updateWizardStepLabel();
}

function updateWizardStepLabel() {
  const label = document.getElementById('wizard-step-label');
  if (label) {
    label.textContent = t('wizard.stepOf', { current: state.wizardStep, total: 3 });
  }
}

function renderWizardContacts() {
  const list = document.getElementById('wiz-contacts-list');
  if (!list) return;
  list.innerHTML = '';

  state.contacts.forEach((c) => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    const title = document.createElement('p');
    title.className = 'contact-card-name';
    title.textContent = c.relation ? `${c.name} (${c.relation})` : c.name;
    const phone = document.createElement('p');
    phone.className = 'contact-card-meta';
    phone.textContent = formatIndianPhoneDisplay(c.phone);
    card.appendChild(title);
    card.appendChild(phone);
    list.appendChild(card);
  });
}

function handleWizardAddContact(event) {
  event.preventDefault();
  const nameInput = document.getElementById('wiz-contact-name');
  const phoneInput = document.getElementById('wiz-contact-phone');
  const relInput = document.getElementById('wiz-contact-rel');
  const errBox = document.getElementById('wiz-contact-error');
  const errText = document.getElementById('wiz-contact-error-text');

  if (state.contacts.length >= MAX_CONTACTS) {
    errText.textContent = t('contacts.limitReached');
    errBox.classList.remove('hidden');
    return;
  }

  const name = nameInput.value.trim();
  const phoneCheck = validateIndianPhone(phoneInput.value.trim());
  const relation = relInput.value.trim();

  if (!name) {
    errText.textContent = t('contacts.errNameRequired');
    errBox.classList.remove('hidden');
    return;
  }
  if (!phoneCheck.valid) {
    errText.textContent = t('contacts.errPhoneInvalid');
    errBox.classList.remove('hidden');
    return;
  }

  errBox.classList.add('hidden');
  state.contacts.push({
    id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    phone: phoneCheck.normalized,
    relation
  });
  saveToStorage(STORAGE_KEYS.CONTACTS, state.contacts);

  nameInput.value = '';
  phoneInput.value = '';
  relInput.value = '';
  renderWizardContacts();
  renderContactsList();
  showToast(t('contacts.savedToast'));
}

function completeOnboarding() {
  saveToStorage(STORAGE_KEYS.ONBOARDED, true);
  state.isWizardTest = false;
  showScreen('home');
}

/* ==================== MODAL DIALOG ==================== */
function openConfirmModal(message, onConfirm) {
  state.confirmCallback = onConfirm;
  document.getElementById('confirm-modal-message').textContent = message;
  document.getElementById('confirm-modal').classList.remove('hidden');
  document.getElementById('btn-modal-confirm').focus();
}

function closeConfirmModal() {
  state.confirmCallback = null;
  document.getElementById('confirm-modal').classList.add('hidden');
}

/* ==================== PWA SERVICE WORKER & INSTALL ==================== */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./service-worker.js')
        .catch((err) => console.warn('Service Worker registration failed:', err));
    });
  }
}

function setupInstallPrompt() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    state.deferredInstallPrompt = event;
    const banner = document.getElementById('install-banner');
    if (banner) {
      banner.classList.remove('hidden');
    }
  });

  const installBtn = document.getElementById('btn-install-app');
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      document.getElementById('install-banner').classList.add('hidden');
    });
  }

  const dismissBtn = document.getElementById('btn-dismiss-install');
  if (dismissBtn) {
    dismissBtn.addEventListener('click', () => {
      document.getElementById('install-banner').classList.add('hidden');
    });
  }
}

/* ==================== EVENT BINDINGS & INIT ==================== */
function bindEvents() {
  // Language switcher in header
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  // Back button in header
  document.getElementById('btn-header-back').addEventListener('click', () => {
    if (state.currentScreen === 'responder') {
      showScreen('profile');
    } else if (state.currentScreen === 'sos-send' && state.isWizardTest) {
      completeOnboarding();
    } else {
      state.isWizardTest = false;
      showScreen('home');
    }
  });

  // Navigation buttons
  document.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => showScreen(btn.getAttribute('data-nav')));
  });

  // SOS Trigger & Flow
  document.getElementById('btn-sos').addEventListener('click', () => startSosFlow(false));
  document.getElementById('btn-cancel-sos').addEventListener('click', cancelSosFlow);
  document.getElementById('btn-retry-location').addEventListener('click', fetchHighAccuracyLocation);
  document.getElementById('btn-sos-done').addEventListener('click', () => {
    if (state.isWizardTest) {
      completeOnboarding();
    } else {
      showScreen('home');
    }
  });

  // Web Share API
  document.getElementById('btn-web-share').addEventListener('click', async () => {
    if (typeof navigator.share !== 'function') return;
    try {
      await navigator.share({
        title: 'HelpNow Emergency SOS',
        text: composeSosMessage()
      });
      speak(t('sos.voiceSent'));
    } catch (err) {
      if (err && err.name !== 'AbortError') {
        console.warn('Web Share error:', err);
      }
    }
  });

  // Copy Message
  document.getElementById('btn-copy-message').addEventListener('click', async () => {
    const msg = composeSosMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast(t('sos.copiedToast'));
    } catch {
      showToast(msg);
    }
  });

  // Medical Info & Responder View
  document.getElementById('profile-form').addEventListener('submit', handleProfileSave);
  document.getElementById('btn-show-responders').addEventListener('click', () => showScreen('responder'));
  document.getElementById('btn-close-responder').addEventListener('click', () => showScreen('profile'));
  document.getElementById('btn-close-responder-bottom').addEventListener('click', () => showScreen('profile'));

  // Emergency Contacts
  document.getElementById('btn-show-add-contact').addEventListener('click', openAddContactForm);
  document.getElementById('btn-cancel-contact').addEventListener('click', hideContactForm);
  document.getElementById('contact-form').addEventListener('submit', handleSaveContact);

  document.querySelectorAll('.chip-btn[data-rel-key]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.getElementById('contact-relation').value = chip.textContent.trim();
    });
  });

  // Settings
  document.querySelectorAll('[data-setting-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-setting-lang')));
  });

  document.querySelectorAll('[data-countdown]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.settings.countdownSeconds = Number(btn.getAttribute('data-countdown'));
      saveToStorage(STORAGE_KEYS.SETTINGS, state.settings);
      renderSettingsState();
    });
  });

  document.getElementById('btn-toggle-test-mode').addEventListener('click', () => {
    state.settings.testMode = !state.settings.testMode;
    saveToStorage(STORAGE_KEYS.SETTINGS, state.settings);
    renderSettingsState();
  });

  document.getElementById('btn-toggle-voice').addEventListener('click', () => {
    state.settings.voiceEnabled = !state.settings.voiceEnabled;
    saveToStorage(STORAGE_KEYS.SETTINGS, state.settings);
    renderSettingsState();
  });

  document.getElementById('btn-test-voice').addEventListener('click', () => {
    const prev = state.settings.voiceEnabled;
    state.settings.voiceEnabled = true;
    speak(t('settings.voiceSample'));
    state.settings.voiceEnabled = prev;
  });

  document.getElementById('btn-run-wizard').addEventListener('click', startOnboardingWizard);

  document.getElementById('btn-clear-data').addEventListener('click', () => {
    openConfirmModal(t('settings.confirmClear'), () => {
      localStorage.removeItem(STORAGE_KEYS.PROFILE);
      localStorage.removeItem(STORAGE_KEYS.CONTACTS);
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
      localStorage.removeItem(STORAGE_KEYS.ONBOARDED);
      state.profile = { ...DEFAULT_PROFILE };
      state.contacts = [];
      state.settings = { ...DEFAULT_SETTINGS };
      applyTranslations();
      showToast(t('settings.clearedToast'));
      startOnboardingWizard();
    });
  });

  // Onboarding Wizard buttons
  document.getElementById('btn-wiz-1-next').addEventListener('click', () => {
    state.profile.fullName = document.getElementById('wiz-fullName').value.trim();
    state.profile.age = document.getElementById('wiz-age').value.trim();
    state.profile.bloodGroup = document.getElementById('wiz-bloodGroup').value.trim();
    state.profile.conditions = document.getElementById('wiz-conditions').value.trim();
    saveToStorage(STORAGE_KEYS.PROFILE, state.profile);
    setWizardStep(2);
  });

  document.getElementById('btn-wiz-skip').addEventListener('click', completeOnboarding);
  document.getElementById('wiz-contact-form').addEventListener('submit', handleWizardAddContact);
  document.getElementById('btn-wiz-2-next').addEventListener('click', () => setWizardStep(3));
  document.getElementById('btn-wiz-2-back').addEventListener('click', () => setWizardStep(1));
  document.getElementById('btn-wiz-3-back').addEventListener('click', () => setWizardStep(2));
  document.getElementById('btn-wiz-test-sos').addEventListener('click', () => startSosFlow(true));
  document.getElementById('btn-wiz-finish').addEventListener('click', completeOnboarding);

  // Confirmation Modal
  document.getElementById('btn-modal-confirm').addEventListener('click', () => {
    const cb = state.confirmCallback;
    closeConfirmModal();
    if (typeof cb === 'function') cb();
  });
  document.getElementById('btn-modal-cancel').addEventListener('click', closeConfirmModal);
}

function init() {
  loadAppData();
  bindEvents();
  applyTranslations();
  registerServiceWorker();
  setupInstallPrompt();

  const onboarded = loadFromStorage(STORAGE_KEYS.ONBOARDED, false);
  if (!onboarded) {
    startOnboardingWizard();
  } else {
    showScreen('home');
  }
}

document.addEventListener('DOMContentLoaded', init);
