
const fs = require('fs');
const path = require('path');

const messagesDir = path.join(process.cwd(), 'messages');
const enDir = path.join(messagesDir, 'en');

function getAllJsonFiles(dir, fileList = [], baseDir = '') {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            getAllJsonFiles(filePath, fileList, path.join(baseDir, file));
        } else {
            if (path.extname(file) === '.json') {
                fileList.push(path.join(baseDir, file));
            }
        }
    });

    return fileList;
}

async function run() {
    try {
        // Get all EN json files
        const enFiles = getAllJsonFiles(enDir);

        // Get all languages
        const languages = fs.readdirSync(messagesDir).filter(f => f !== 'en' && fs.statSync(path.join(messagesDir, f)).isDirectory());

        console.log('# JSON Comparison Report\n');
        console.log(`Base Language: English (en)`);
        console.log(`Target Languages: ${languages.join(', ')}\n`);

        const missingFiles = [];
        const invalidFiles = [];
        const missingKeys = [];

        for (const file of enFiles) {
            const enPath = path.join(enDir, file);
            let enContent;
            try {
                enContent = JSON.parse(fs.readFileSync(enPath, 'utf8'));
            } catch (e) {
                console.error(`CRITICAL: English file ${file} is invalid JSON!`);
                continue;
            }

            for (const lang of languages) {
                const targetPath = path.join(messagesDir, lang, file);

                if (!fs.existsSync(targetPath)) {
                    missingFiles.push({ lang, file });
                    continue;
                }

                let targetContent;
                try {
                    targetContent = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
                } catch (e) {
                    invalidFiles.push({ lang, file, error: e.message });
                    continue;
                }

                // Check top-level keys
                const enKeys = Object.keys(enContent);
                const targetKeys = Object.keys(targetContent);

                const missing = enKeys.filter(k => !targetKeys.includes(k));
                if (missing.length > 0) {
                    missingKeys.push({ lang, file, keys: missing });
                }

                // Specific check for 'seo', 'meta', 'hero' if they exist in EN
                if (enContent.seo && !targetContent.seo) {
                    missingKeys.push({ lang, file, keys: ['seo (object)'] });
                }
                if (enContent.meta && !targetContent.meta) {
                    missingKeys.push({ lang, file, keys: ['meta (object)'] });
                }
                if (enContent.hero && !targetContent.hero) {
                    missingKeys.push({ lang, file, keys: ['hero (object)'] });
                }
            }
        }

        if (missingFiles.length > 0) {
            console.log('## Missing Files');
            missingFiles.forEach(item => {
                console.log(`- [ ] \`${item.lang}\`: ${item.file}`);
            });
            console.log('');
        }

        if (invalidFiles.length > 0) {
            console.log('## Invalid JSON Files');
            invalidFiles.forEach(item => {
                console.log(`- [ ] \`${item.lang}/${item.file}\`: ${item.error}`);
            });
            console.log('');
        }

        if (missingKeys.length > 0) {
            console.log('## Missing Keys in Existing Files');
            missingKeys.forEach(item => {
                console.log(`- [ ] \`${item.lang}/${item.file}\`: Missing keys [${item.keys.join(', ')}]`);
            });
            console.log('');
        }

        if (missingFiles.length === 0 && invalidFiles.length === 0 && missingKeys.length === 0) {
            console.log('## Status: All Clear');
            console.log('No missing files or top-level keys found.');
        }

    } catch (error) {
        console.error("An error occurred:", error);
    }
}

run();
