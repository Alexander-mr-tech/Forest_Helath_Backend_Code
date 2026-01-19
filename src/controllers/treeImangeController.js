import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ UPDATED: The correct path found via 'where python'
const pythonPath = 'C:\\Users\\sikan\\miniconda3\\envs\\forest\\python.exe'; 

function runTreeDetection(closeImage, farImage, outputImage) {
    return new Promise((resolve, reject) => {
        // Since we are setting cwd below, we can just use the filename here
        const scriptPath = 'bridge_stereo_update.py'; 
        
        // Convert the input/output paths to ABSOLUTE paths because relative paths
        // will break when we change the working directory.
        const absClose = path.resolve(closeImage);
        const absFar = path.resolve(farImage);
        const absOutput = path.resolve(outputImage);

        console.log(`Using Python: ${pythonPath}`);
        console.log(`Running Script: ${scriptPath}`);
        console.log(`Working Directory: D:\\Mask_RCNN`);

        // ✅ KEY FIX: Add the { cwd: ... } option as the third argument
        const process = spawn(
            pythonPath, 
            [scriptPath, absClose, absFar, absOutput], 
            { cwd: 'D:\\Mask_RCNN' } // <--- Forces Python to run inside this folder
        );
        
        let dataString = '';
        let errorString = '';

        process.stdout.on('data', (data) => dataString += data.toString());
        process.stderr.on('data', (data) => errorString += data.toString());

        process.on('close', (code) => {
            // ... (rest of the code is the same) ...
            if (code !== 0) return reject(new Error(`Script failed: ${errorString}`));
            try {
                const jsonStart = dataString.indexOf('{');
                const jsonEnd = dataString.lastIndexOf('}');
                if (jsonStart === -1) throw new Error("No JSON found in output");
                
                const cleanJson = dataString.substring(jsonStart, jsonEnd + 1);
                resolve(JSON.parse(cleanJson));
            } catch (e) {
                reject(new Error(`JSON Parse error: ${e.message}\nRaw Output: ${dataString}`));
            }
        });
    });
}

export const analyzeTree = async (req, res) => {
    try {
        if (!req.files || !req.files['close_image'] || !req.files['far_image']) {
            return res.status(400).json({ success: false, error: "Missing images" });
        }

        const closeFile = req.files['close_image'][0].path;
        const farFile = req.files['far_image'][0].path;
        const outputFile = path.join('uploads', `result-${Date.now()}.jpg`);

        console.log("Processing images...");
        const result = await runTreeDetection(closeFile, farFile, outputFile);

        res.json({
            success: true,
            data: result.metrics,
            // Replace localhost with 10.0.2.2 if testing on Android Emulator
            output_image_url: `http://192.168.0.104:5000/${outputFile.replace(/\\/g, '/')}`
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: error.message });
    }
}; 