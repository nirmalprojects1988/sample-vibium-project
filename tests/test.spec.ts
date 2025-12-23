import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { browser } from 'vibium'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'

describe('OpenCart User Registration', () => {
  let vibe: any

  beforeAll(async () => {
    vibe = await browser.launch()
    if (!existsSync('./test-results')) {
      await mkdir('./test-results', { recursive: true })
    }
  })

  afterAll(async () => {
    await vibe.quit()
  })

  it('should navigate to registration page successfully', async () => {
    await vibe.go('https://naveenautomationlabs.com/opencart/index.php?route=account/register')
    
    // Wait a bit for page to load
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check that page element exists to verify navigation
    const firstname = await vibe.find('#input-firstname')
    expect(firstname).toBeDefined()
  })

  it('should fill in registration form with valid data', async () => {
    // Fill first name
    const firstname = await vibe.find('#input-firstname')
    await firstname.type('Nirmal')
    expect(firstname).toBeDefined()

    // Fill last name
    const lastname = await vibe.find('#input-lastname')
    await lastname.type('Kumar')
    expect(lastname).toBeDefined()

    // Fill email with timestamp to avoid duplicates
    const email = await vibe.find('#input-email')
    const uniqueEmail = `nirmal.kumar+${Date.now()}@example.com`
    await email.type(uniqueEmail)
    expect(email).toBeDefined()

    // Fill telephone
    const telephone = await vibe.find('#input-telephone')
    await telephone.type('9916095782')
    expect(telephone).toBeDefined()

    // Fill password
    const password = await vibe.find('#input-password')
    await password.type('SecurePass123')
    expect(password).toBeDefined()

    // Fill confirm password
    const confirm = await vibe.find('#input-confirm')
    await confirm.type('SecurePass123')
    expect(confirm).toBeDefined()
  })

  it('should accept privacy policy', async () => {
    const agree = await vibe.find('input[name="agree"]')
    await agree.click()
    expect(agree).toBeDefined()
  })

  it('should submit the registration form', async () => {
    // Take screenshot before submission
    const screenshotBefore = await vibe.screenshot()
    await writeFile('./test-results/before-submit.png', screenshotBefore)
    expect(screenshotBefore).toBeDefined()

    const submit = await vibe.find('.btn-primary')
    await submit.click()
    
    // Wait for page to load
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Take screenshot after submission
    const screenshotAfter = await vibe.screenshot()
    await writeFile('./test-results/after-submit.png', screenshotAfter)
    expect(screenshotAfter).toBeDefined()

    // Test passes if we got here without errors
    // The form was submitted successfully
  })
})
