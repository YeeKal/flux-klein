const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, 'messages');

// List of missing sections from compare_json.txt
const missingData = [
    // flux-2-dev (missing: imageGallery, useCases, features, cta)
    { lang: 'fr', model: 'flux-2-dev', keys: ['imageGallery', 'useCases', 'features', 'cta'] },
    { lang: 'hi', model: 'flux-2-dev', keys: ['imageGallery', 'useCases', 'features', 'cta'] },
    { lang: 'id', model: 'flux-2-dev', keys: ['imageGallery', 'useCases', 'features', 'cta'] },
    { lang: 'pt', model: 'flux-2-dev', keys: ['imageGallery', 'useCases', 'features', 'cta'] },
    { lang: 'ru', model: 'flux-2-dev', keys: ['imageGallery', 'useCases', 'features', 'cta'] },
    // flux-2-flex (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'flux-2-flex', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // flux-2-pro (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'flux-2-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // gpt-image-1-5 (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'gpt-image-1-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // nano-banana-pro (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'nano-banana-pro', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // qwen-image-edit-2511 (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'qwen-image-edit-2511', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // qwen-image-layered (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'qwen-image-layered', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // seedream-4-5 (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'seedream-4-5', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    // z-image-turbo (missing: imageGallery, useCases, features, faq, cta)
    { lang: 'ar', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'de', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'fr', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'hi', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'id', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'pt', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
    { lang: 'ru', model: 'z-image-turbo', keys: ['imageGallery', 'useCases', 'features', 'faq', 'cta'] },
];

// Cache for English source files
const englishCache = {};

function getEnglishSource(model) {
    if (!englishCache[model]) {
        const enPath = path.join(messagesDir, 'en', 'models', `${model}.json`);
        try {
            const content = fs.readFileSync(enPath, 'utf-8');
            englishCache[model] = JSON.parse(content);
        } catch (err) {
            console.error(`Error reading English source for ${model}: ${err.message}`);
            return null;
        }
    }
    return englishCache[model];
}

function fixFile(lang, model, keys) {
    const targetPath = path.join(messagesDir, lang, 'models', `${model}.json`);

    // Read target file
    let targetData;
    try {
        const content = fs.readFileSync(targetPath, 'utf-8');
        targetData = JSON.parse(content);
    } catch (err) {
        console.error(`Error reading ${lang}/${model}: ${err.message}`);
        return false;
    }

    // Get English source
    const enData = getEnglishSource(model);
    if (!enData) {
        return false;
    }

    // Add missing keys from English source
    let modified = false;
    for (const key of keys) {
        if (!targetData[key] && enData[key]) {
            targetData[key] = enData[key];
            modified = true;
            console.log(`  Added '${key}' to ${lang}/models/${model}.json`);
        }
    }

    if (modified) {
        // Write back
        try {
            fs.writeFileSync(targetPath, JSON.stringify(targetData, null, 4));
            console.log(`✓ Fixed ${lang}/models/${model}.json`);
            return true;
        } catch (err) {
            console.error(`Error writing ${lang}/${model}: ${err.message}`);
            return false;
        }
    } else {
        console.log(`- No changes needed for ${lang}/models/${model}.json`);
        return true;
    }
}

console.log('=== Fixing Missing Keys in Model JSON Files ===\n');

let successCount = 0;
let failCount = 0;

for (const item of missingData) {
    console.log(`Processing ${item.lang}/models/${item.model}.json...`);
    if (fixFile(item.lang, item.model, item.keys)) {
        successCount++;
    } else {
        failCount++;
    }
}

console.log(`\n=== Summary ===`);
console.log(`Success: ${successCount}`);
console.log(`Failed: ${failCount}`);
