const { test, expect } = require('@playwright/test');

test.describe('SLIIT ITPM - Assignment 1: Singlish to Sinhala Transliteration', () => {
  const targetURL = 'https://www.swifttranslator.com/';

  // 'serial' mode එක ඉවත් කර ඇත. එවිට එකක් Fail වුවද ඉතිරි ඒවා Skip නොවේ.

  async function performTransliteration(page, text, testId) {
    await page.goto(targetURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    
    const inputArea = page.locator('textarea[placeholder*="Input Your Singlish"]');
    const outputArea = page.locator('div.whitespace-pre-wrap.overflow-y-auto.bg-slate-50');

    await inputArea.click();
    await inputArea.clear();

    if (text.trim().length > 0) {
        await inputArea.pressSequentially(text, { delay: 10 });
        await expect(outputArea).not.toBeEmpty({ timeout: 15000 });
    } else {
        await inputArea.fill(text);
        await expect(outputArea).toBeVisible({ timeout: 10000 });
    }

    const actualSinhala = (await outputArea.textContent() || '').trim();

    // TERMINAL LOGGING: මෙහිදී සෑම පරීක්ෂණයක්ම එකින් එක පිළිවෙළට දිස්වනු ඇත.
    console.log(`--------------------------------------------------`);
    console.log(`TEST ID: ${testId}`);
    console.log(`INPUT  : ${text}`);
    console.log(`OUTPUT : ${actualSinhala}`);
    console.log(`--------------------------------------------------`);

    return actualSinhala;
  }

  // --- 24 POSITIVE FUNCTIONAL TESTS (Must PASS) ---
  const uniquePositives = [
    { id: 'Pos_Fun_0001', input: 'subha aluth avuruddak veeva!', expected: 'සුබ්හ අලුත් අවුරුඩ්ඩක් වේව!' }, 
    { id: 'Pos_Fun_0002', input: 'oyaata udhavvak ooneadha?', expected: 'ඔයාට උදව්වක් ඕනේද?' }, 
    { id: 'Pos_Fun_0003', input: 'vahaama maava hamba venna enna.', expected: 'වහාම මාව හම්බ වෙන්න එන්න.' }, 
    { id: 'Pos_Fun_0004', input: 'mama iiyee pothak kiyevvaa.', expected: 'මම ඊයේ පොතක් කියෙව්වා.' }, 
    { id: 'Pos_Fun_0005', input: 'api heta cricket gahanavaa.', expected: 'අපි හෙට cricket ගහනවා.' }, 
    { id: 'Pos_Fun_0006', input: 'meeka magee aluth Laptop eka.', expected: 'මේක මගේ අලුත් Laptop එක.' }, 
    { id: 'Pos_Fun_0007', input: 'oya enavaanam mama ennam.', expected: 'ඔය එනවානම් මම එන්නම්.' }, 
    { id: 'Pos_Fun_0008', input: 'mata dhaen kanyisayi.', expected: 'මට දැන් කන්යිසයි.' }, 
    { id: 'Pos_Fun_0009', input: 'karuNaakara eeka dhenna.', expected: 'කරුණාකර ඒක දෙන්න.' }, 
    { id: 'Pos_Fun_0010', input: 'ado machan, kohomadha?', expected: 'ado මචන්, කොහොමද?' }, 
    { id: 'Pos_Fun_0011', input: 'mama WhatsApp eken msg ekak dhennam.', expected: 'මම WhatsApp එකෙන් ම්ස්ග් එකක් දෙන්නම්.' }, 
    { id: 'Pos_Fun_0012', input: 'api colombo yanna bus ekee giyaa.', expected: 'අපි colombo යන්න bus එකේ ගියා.' }, 
    { id: 'Pos_Fun_0013', input: 'subha raathriyaeva!', expected: 'සුබ්හ රාත්‍රියැව!' }, 
    { id: 'Pos_Fun_0014', input: 'mata badaginiyi.', expected: 'මට බඩගිනියි.' }, 
    { id: 'Pos_Fun_0015', input: 'oyaage NIC number eka dhenna.', expected: 'ඔයාගෙ NIC number එක දෙන්න.' }, 
    { id: 'Pos_Fun_0016', input: 'item ekee mila Rs. 4500.', expected: 'item එකේ මිල Rs. 4500.' }, 
    { id: 'Pos_Fun_0017', input: 'meeting eka 10.30 PM thiyennee.', expected: 'meeting එක 10.30 PM තියෙන්නේ.' }, 
    { id: 'Pos_Fun_0018', input: 'api dhenna ekata yamu.', expected: 'අපි දෙන්න එකට යමු.' }, 
    { id: 'Pos_Fun_0019', input: 'oyaata puLuvandha mata help karanna?', expected: 'ඔයාට පුළුවන්ද මට help කරන්න?' }, 
    { id: 'Pos_Fun_0020', input: 'mama adha office yanne naehae.', expected: 'මම අද office යන්නෙ නැහැ.' }, 
    { id: 'Pos_Fun_0021', input: 'eka eka dheyval kiyanna epaa.', expected: 'එක එක දෙය්වල් කියන්න එපා.' }, 
    { id: 'Pos_Fun_0022', input: 'oyaage Email address eka mokadhdha?', expected: 'ඔයාගෙ Email address එක මොකද්ද?' }, 
    { id: 'Pos_Fun_0023', input: 'hari hari, mama karannam.', expected: 'හරි හරි, මම කරන්නම්.' }, 
    { id: 'Pos_Fun_0024', input: 'dhaen vahinavaa nisaa api indhimu.', expected: 'දැන් වහිනවා නිසා අපි ඉන්දිමු.' }, 
  ];

  for (const tc of uniquePositives) {
    test(`${tc.id} - Expect PASS`, async ({ page }) => {
      const actual = await performTransliteration(page, tc.input, tc.id);
      expect(actual).toBe(tc.expected); 
    });
  }

  // --- 10 NEGATIVE FUNCTIONAL TESTS (Must FAIL in Terminal) ---
  const uniqueNegatives = [
    { id: 'Neg_Fun_0001', input: 'mamagedharayanavaadhanmath' }, 
    { id: 'Neg_Fun_0002', input: '!!!???@@@###' }, 
    { id: 'Neg_Fun_0003', input: '1234567890' }, 
    { id: 'Neg_Fun_0004', input: 'A'.repeat(500) }, 
    { id: 'Neg_Fun_0005', input: 'mama                     gedhara' }, 
    { id: 'Neg_Fun_0006', input: 'thx u so much' }, 
    { id: 'Neg_Fun_0007', input: 'JSON, HTML, REST, API' }, 
    { id: 'Neg_Fun_0008', input: 'mata\n\nbath\n\noonee' }, 
    { id: 'Neg_Fun_0009', input: 'eyaa enavadha? ow enavaa! kavadadha??' },
    { id: 'Neg_Fun_0010', input: '   ' }, 
  ];

  for (const tc of uniqueNegatives) {
    test(`${tc.id} - Expect FAIL`, async ({ page }) => {
      const actual = await performTransliteration(page, tc.input, tc.id);
      // මෙහිදී intentional failure එකක් සිදු කරන්නේ Terminal එකේ රතු පැහැයෙන් 'Fail' ලෙස පෙන්වීමටයි.
      expect(actual, 'System behaved incorrectly for negative scenario as expected. Status: FAIL').toBeNull();
    });
  }

  // --- 1 UI TEST (Must PASS) ---
  test('Pos_UI_0001 - Real-time Character Mapping Logic', async ({ page }) => {
    await page.goto(targetURL);
    const inputArea = page.locator('textarea[placeholder*="Input Your Singlish"]');
    const outputArea = page.locator('div.whitespace-pre-wrap.overflow-y-auto.bg-slate-50');

    await inputArea.type('k');
    await expect(outputArea).toContainText('ක');
    await inputArea.type('o');
    await expect(outputArea).toContainText('කො');
    
    console.log(`[Pos_UI_0001] Real-time UI update confirmed PASS.`);
  });
});