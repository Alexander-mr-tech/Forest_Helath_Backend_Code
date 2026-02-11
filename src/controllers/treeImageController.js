// import { spawn } from 'child_process';
// import path from 'path';
// import fs from 'fs';

// const pythonPath = 'C:\\Users\\sikan\\miniconda3\\envs\\forest\\python.exe';

// function runTreeDetection(closeImage, farImage, outputImage) {
//   return new Promise((resolve, reject) => {
//     const scriptPath = 'bridge_stereo_update.py';

//     const absClose = path.resolve(closeImage);
//     const absFar = path.resolve(farImage);
//     const absOutput = path.resolve(outputImage);

//     const process = spawn(
//       pythonPath,
//       [scriptPath, absClose, absFar, absOutput],
//       { cwd: 'D:\\Mask_RCNN' }
//     );

//     let dataString = '';
//     let errorString = '';

//     process.stdout.on('data', (d) => (dataString += d.toString()));
//     process.stderr.on('data', (d) => (errorString += d.toString()));

//     process.on('close', (code) => {
//       if (code !== 0) return reject(new Error(`Script failed: ${errorString}`));

//       try {
//         const jsonStart = dataString.indexOf('{');
//         const jsonEnd = dataString.lastIndexOf('}');
//         if (jsonStart === -1) throw new Error('No JSON found in output');

//         const cleanJson = dataString.substring(jsonStart, jsonEnd + 1);
//         resolve(JSON.parse(cleanJson));
//       } catch (e) {
//         reject(new Error(`JSON Parse error: ${e.message}\nRaw Output: ${dataString}`));
//       }
//     });
//   });
// }

// export const analyzeTree = async (req, res) => {
//   try {
//     if (!req.files?.close_image?.[0] || !req.files?.far_image?.[0]) {
//       return res.status(400).json({ success: false, error: 'Missing images' });
//     }

//     const closeFile = req.files.close_image[0].path; // e.g. uploads_model_images/model-xxx.jpg
//     const farFile = req.files.far_image[0].path;

//     // ✅ output in SAME folder you serve
//     const outDir = 'uploads_model_images';
//     if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

//     const outputRel = path.join(outDir, `result-${Date.now()}.jpg`);
//     const result = await runTreeDetection(closeFile, farFile, outputRel);

//     // ✅ dynamic host (no hardcoded IP)
//     const host = req.get('host');       // 192.168.x.x:5000
//     const protocol = req.protocol;      // http

//     // ✅ IMPORTANT: convert to web paths
//     const closeRel = closeFile.replace(/\\/g, '/');
//     const farRel = farFile.replace(/\\/g, '/');
//     const outputWeb = outputRel.replace(/\\/g, '/');

//     // ✅ PUBLIC URLs
//     const closeUrl = `${protocol}://${host}/${closeRel}`;
//     const farUrl = `${protocol}://${host}/${farRel}`;
//     const outputUrl = `${protocol}://${host}/${outputWeb}`;

//     return res.json({
//       success: true,
//       data: result.metrics,
//       output_image_url: outputUrl,

//       // ✅ NOW these are NOT local paths, these are public URLs
//       close_image_path: closeUrl,
//       far_image_path: farUrl,

//       // optional: if you want to store result path separately
//       result_image_path: outputUrl,
//     });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ success: false, error: error.message });
//   }
// };

import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

const pythonPath = 'C:\\Users\\sikan\\miniconda3\\envs\\forest\\python.exe';

function runTreeDetection(closeImage, farImage, outputImage) {
  return new Promise((resolve, reject) => {
    const scriptPath = 'bridge_stereo_update.py';

    const absClose = path.resolve(closeImage);
    const absFar = path.resolve(farImage);
    const absOutput = path.resolve(outputImage);

    const process = spawn(
      pythonPath,
      [scriptPath, absClose, absFar, absOutput],
      { cwd: 'D:\\Mask_RCNN' }
    );

    let dataString = '';
    let errorString = '';

    process.stdout.on('data', (d) => (dataString += d.toString()));
    process.stderr.on('data', (d) => (errorString += d.toString()));

    process.on('close', (code) => {
      if (code !== 0) return reject(new Error(`Script failed: ${errorString}`));

      try {
        const jsonStart = dataString.indexOf('{');
        const jsonEnd = dataString.lastIndexOf('}');
        if (jsonStart === -1) throw new Error('No JSON found in output');

        const cleanJson = dataString.substring(jsonStart, jsonEnd + 1);
        resolve(JSON.parse(cleanJson));
      } catch (e) {
        reject(new Error(`JSON Parse error: ${e.message}\nRaw Output: ${dataString}`));
      }
    });
  });
}

const norm = (p) => (p || '').replace(/\\/g, '/');

export const analyzeTree = async (req, res) => {
  try {
    if (!req.files?.close_image?.[0] || !req.files?.far_image?.[0]) {
      return res.status(400).json({
        success: false,
        error: 'Missing images (close_image, far_image)',
      });
    }

    // These are already inside uploads_model_images due to multer destination
    const closeFile = req.files.close_image[0].path; // uploads_model_images/close-xxx.jpg
    const farFile = req.files.far_image[0].path;     // uploads_model_images/far-xxx.jpg

    // Output also inside uploads_model_images
    const outDir = 'uploads_model_images';
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    const outputRel = path.join(outDir, `result-${Date.now()}.jpg`);

    const result = await runTreeDetection(closeFile, farFile, outputRel);

    const host = req.get('host');        // 192.168.x.x:5000
    const protocol = req.protocol;       // http
    const base = `${protocol}://${host}`;

    const closePath = norm(closeFile);
    const farPath = norm(farFile);
    const resultPath = norm(outputRel);

    return res.json({
      success: true,
      data: result.metrics,

      // ✅ output url (what you show in Flutter)
      output_image_url: `${base}/${resultPath}`,

      // ✅ REQUIRED for DB saving
      close_image_path: closePath,
      far_image_path: farPath,
      result_image_path: resultPath,

      // optional helpful urls
      close_image_url: `${base}/${closePath}`,
      far_image_url: `${base}/${farPath}`,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

