import TreeAssessment from '../models/treeAssessmentModel.js';
import Tree from '../models/treeModel.js';

// export const createTreeAssessment = async (req, res) => {
//   try {
//     const {
//       plot_id,
//       species,
//       latitude,
//       longitude,
//       metrics, // {dbh_cm, biomass_agb, carbon_stock, health_class, estimated_distance_m}
//       files,   // {close_image_path, far_image_path, output_image_path}
//     } = req.body;

//     if (!plot_id || !species || latitude == null || longitude == null || !metrics) {
//       return res.status(400).json({ message: 'plot_id, species, latitude, longitude, metrics required' });
//     }

//     // ✅ Save assessment
//     const row = await TreeAssessment.create({
//       plot_id,
//       species,
//       latitude,
//       longitude,
//       dbh_cm: metrics.dbh_cm ?? null,
//       biomass_agb: metrics.biomass_agb ?? null,
//       carbon_stock: metrics.carbon_stock ?? null,
//       health_class: metrics.health_class ?? null,
//       estimated_distance_m: metrics.estimated_distance_m ?? null,
//       close_image_path: files?.close_image_path ?? null,
//       far_image_path: files?.far_image_path ?? null,
//       output_image_path: files?.output_image_path ?? null,
//     });

//     // ✅ Update Tree count (user counted +1) for that species in that plot
//     const [treeRow] = await Tree.findOrCreate({
//       where: { plot_id, species },
//       defaults: { plot_id, species, count: 0, assigned_count: 0 },
//     });

//     await treeRow.increment('count', { by: 1 });

//     return res.status(201).json({ success: true, assessment: row });
//   } catch (e) {
//     console.error(e);
//     res.status(500).json({ success: false, message: e.message });
//   }
// };

const toFloat = (v) => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

const toObj = (v) => {
  if (!v) return null;
  if (typeof v === 'object') return v;
  // if metrics came as string
  try { return JSON.parse(v); } catch (_) { return null; }
};

export const createTreeAssessment = async (req, res) => {
  try {
    // ✅ accept both naming styles
    const plot_id = req.body.plot_id ?? req.body.plotId;
    const species = req.body.species ?? '';

    // ✅ DB requires lat/lng
    const lat = toFloat(req.body.lat ?? req.body.latitude);
    const lng = toFloat(req.body.lng ?? req.body.longitude);

    // ✅ metrics object
    const metrics = toObj(req.body.metrics);

    // ✅ accept paths top-level OR inside files{}
    const files = req.body.files ?? {};
    const close_image_path =
      req.body.close_image_path ?? files.close_image_path ?? req.body.closeImagePath;

    const far_image_path =
      req.body.far_image_path ?? files.far_image_path ?? req.body.farImagePath;

    // optional
    const result_image_path =
      req.body.result_image_path ?? files.result_image_path ?? req.body.output_image_path ?? files.output_image_path ?? null;

    const output_image_url =
      req.body.output_image_url ?? req.body.outputImageUrl ?? null;

    // ✅ validate required fields
    const missing = [];
    if (!plot_id) missing.push('plot_id');
    if (!species) missing.push('species');
    if (lat === null) missing.push('lat');
    if (lng === null) missing.push('lng');
    if (!metrics) missing.push('metrics');
    if (!close_image_path) missing.push('close_image_path');
    if (!far_image_path) missing.push('far_image_path');

    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`,
        received: {
          plot_id,
          species,
          lat,
          lng,
          close_image_path,
          far_image_path,
          has_metrics: !!metrics,
        },
      });
    }

    // ✅ Save assessment (IMPORTANT: use lat/lng fields)
    const row = await TreeAssessment.create({
      plot_id,
      species,

      // ✅ correct column names for your DB
      lat,
      lng,

      // ✅ store metrics into columns (as you were doing)
      dbh_cm: metrics.dbh_cm ?? null,
      biomass_agb: metrics.biomass_agb ?? null,
      carbon_stock: metrics.carbon_stock ?? null,
      health_class: metrics.health_class ?? null,
      estimated_distance_m: metrics.estimated_distance_m ?? null,

      // ✅ required paths
      close_image_path,
      far_image_path,

      // optional
      result_image_path,
      output_image_url,
    });

    // ✅ Update Tree count (user counted +1)
    const [treeRow] = await Tree.findOrCreate({
      where: { plot_id, species },
      defaults: { plot_id, species, count: 0, assigned_count: 0 },
    });

    await treeRow.increment('count', { by: 1 });

    return res.status(201).json({ success: true, assessment: row });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ success: false, message: e.message });
  }
};

export const getTreeAssessments = async (req, res) => {
  try {
    const { plot_id } = req.query;
    const where = {};
    if (plot_id) where.plot_id = plot_id;

    const rows = await TreeAssessment.findAll({ where, order: [['created_at', 'DESC']] });
    res.json(rows);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
