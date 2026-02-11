// // new modify
// // controllers/plotController.js
// import Plot from '../models/plotModel.js';
// import Tree from '../models/treeModel.js';
// import { Sequelize } from 'sequelize';

// // ✅ relationships (define once)
// Plot.hasMany(Tree, { foreignKey: 'plot_id' });
// Tree.belongsTo(Plot, { foreignKey: 'plot_id' });

// // ---------- helpers ----------
// const normalizeSpecies = (s) => String(s || '').trim().toUpperCase();

// const ensureGeoJsonPolygon = (boundary) => {
//   if (!boundary || boundary.type !== 'Polygon' || !Array.isArray(boundary.coordinates)) {
//     return false;
//   }
//   if (!Array.isArray(boundary.coordinates[0]) || boundary.coordinates[0].length < 4) {
//     // polygon ring should be closed => at least 4 points
//     return false;
//   }
//   return true;
// };

// const uniqueSpeciesList = (trees = []) => {
//   const seen = new Set();
//   const result = [];

//   for (const t of trees) {
//     const sp = normalizeSpecies(t?.species);
//     if (!sp) continue;
//     if (seen.has(sp)) continue;
//     seen.add(sp);

//     result.push({
//       species: sp,
//       // if admin sends count, accept, otherwise default 0
//       count: Number.isFinite(Number(t?.count)) ? Number(t.count) : 0,
//     });
//   }
//   return result;
// };

// // ---------- GET /plots?assigned_to=Ali&status=assigned ----------
// export const getAllPlots = async (req, res) => {
//   try {
//     const { assigned_to, status } = req.query;

//     const where = {};
//     if (assigned_to) where.user_assigned = assigned_to;
//     if (status) where.status = status;

//     const plots = await Plot.findAll({
//       where,
//       include: [{ model: Tree, required: false }],
//       order: [['created_at', 'DESC']],
//     });

//     const data = plots.map(p => {
//       const json = p.toJSON();
//       const trees = json.Trees || [];
//       return {
//         ...json,
//         species_count: trees.length,
//         species_list: trees.map(t => t.species),
//         total_tree_count: trees.reduce((sum, t) => sum + (Number(t.count) || 0), 0),
//       };
//     });

//     res.status(200).json(data);
//   } catch (err) {
//     console.error('Error fetching plots:', err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // ---------- GET /plots/:id ----------
// export const getPlotById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const plot = await Plot.findByPk(id, {
//       include: [{ model: Tree, required: false }],
//       attributes: {
//         include: [
//           [Sequelize.fn('ST_AsGeoJSON', Sequelize.col('boundary')), 'boundary_geojson'],
//         ],
//       },
//     });

//     if (!plot) return res.status(404).json({ message: 'Plot not found' });

//     const json = plot.toJSON();
//     const trees = json.Trees || [];

//     // ✅ boundary_geojson is a string -> convert to object
//     const boundary = json.boundary_geojson ? JSON.parse(json.boundary_geojson) : null;

//     // Remove helper field
//     delete json.boundary_geojson;

//     return res.status(200).json({
//       ...json,
//       boundary, // ✅ always GeoJSON object now
//       species_count: trees.length,
//       species_list: trees.map((t) => t.species),
//       total_tree_count: trees.reduce((sum, t) => sum + (Number(t.count) || 0), 0),
//     });
//   } catch (err) {
//     console.error('Error fetching plot:', err);
//     return res.status(500).json({ message: 'Internal server error: ' + err.message });
//   }
// };



// // ---------- POST /plots ----------
// // Admin create plot + assign + species list (count default 0)
// // body:
// // {
// //   plot_name, boundary, assigned_to, trees:[{species:"MANGO"},{species:"NEEM"}]
// // }
// export const createPlot = async (req, res) => {
//   const trx = await Plot.sequelize.transaction();
//   try {
//     const { plot_name, boundary, assigned_to, trees } = req.body;

//     if (!plot_name) {
//       await trx.rollback();
//       return res.status(400).json({ message: 'plot_name is required' });
//     }

//     if (!ensureGeoJsonPolygon(boundary)) {
//       await trx.rollback();
//       return res.status(400).json({ message: 'Invalid GeoJSON Polygon boundary format' });
//     }

//     // create plot
//     const plot = await Plot.create({
//       plot_name,
//       boundary: Sequelize.fn('ST_GeomFromGeoJSON', JSON.stringify(boundary)),
//       user_assigned: assigned_to || null,
//       status: assigned_to ? 'assigned' : 'draft',
//       assigned_at: assigned_to ? new Date() : null,
//       created_at: new Date(),
//       updated_at: new Date(),
//     }, { transaction: trx });

//     // create species list (if provided)
//     const uniqueTrees = uniqueSpeciesList(trees);
//     if (uniqueTrees.length > 0) {
//       const rows = uniqueTrees.map(t => ({
//         plot_id: plot.plot_id,
//         species: t.species,
//         count: t.count ?? 0,
//       }));

//       await Tree.bulkCreate(rows, { transaction: trx });
//     }

//     await trx.commit();
//     return res.status(201).json({
//       message: 'Plot created successfully',
//       plot_id: plot.plot_id,
//       status: plot.status,
//     });
//   } catch (err) {
//     await trx.rollback();
//     console.error('Error creating plot:', err);
//     return res.status(500).json({ message: 'Internal server error: ' + err.message });
//   }
// };

// // ---------- PUT /plots/:id/assign ----------
// // body:
// // { assigned_to:"Ali", trees:[{species:"MANGO"},{species:"NEEM"}] }
// export const assignPlot = async (req, res) => {
//   const trx = await Plot.sequelize.transaction();
//   try {
//     const { id } = req.params;
//     const { assigned_to, trees } = req.body;

//     if (!assigned_to) {
//       await trx.rollback();
//       return res.status(400).json({ message: 'assigned_to is required' });
//     }

//     const plot = await Plot.findByPk(id, { transaction: trx, lock: trx.LOCK.UPDATE });
//     if (!plot) {
//       await trx.rollback();
//       return res.status(404).json({ message: 'Plot not found' });
//     }

//     plot.user_assigned = assigned_to;
//     plot.status = 'assigned';
//     plot.assigned_at = new Date();
//     plot.updated_at = new Date();
//     await plot.save({ transaction: trx });

//     if (Array.isArray(trees)) {
//       const uniqueTrees = uniqueSpeciesList(trees);

//       // replace current trees (requirements list)
//       await Tree.destroy({ where: { plot_id: id }, transaction: trx });

//       if (uniqueTrees.length > 0) {
//         await Tree.bulkCreate(
//           uniqueTrees.map(t => ({
//             plot_id: plot.plot_id,
//             species: t.species,
//             count: 0,
//           })),
//           { transaction: trx }
//         );
//       }
//     }

//     await trx.commit();
//     return res.status(200).json({ message: 'Plot assigned successfully', plot_id: plot.plot_id });
//   } catch (err) {
//     await trx.rollback();
//     console.error('Error assigning plot:', err);
//     return res.status(500).json({ message: 'Internal server error: ' + err.message });
//   }
// };

// // ---------- PUT /plots/:id/complete ----------
// // body:
// // { trees:[{species:"MANGO",count:10},{species:"NEEM",count:5}] }
// export const completePlot = async (req, res) => {
//   const trx = await Plot.sequelize.transaction();
//   try {
//     const { id } = req.params;
//     const { trees } = req.body;

//     const plot = await Plot.findByPk(id, {
//       include: [{ model: Tree, required: false }],
//       transaction: trx,
//       lock: trx.LOCK.UPDATE,
//     });

//     if (!plot) {
//       await trx.rollback();
//       return res.status(404).json({ message: 'Plot not found' });
//     }

//     if (plot.status !== 'assigned') {
//       await trx.rollback();
//       return res.status(400).json({ message: `Plot must be 'assigned' to complete. Current: ${plot.status}` });
//     }

//     const existingTrees = plot.Trees || [];
//     const expectedSpecies = existingTrees.map(t => normalizeSpecies(t.species));

//     if (!Array.isArray(trees)) {
//       await trx.rollback();
//       return res.status(400).json({ message: 'trees array is required' });
//     }

//     // must submit exact same count
//     if (trees.length !== expectedSpecies.length) {
//       await trx.rollback();
//       return res.status(400).json({
//         message: `You must submit exactly ${expectedSpecies.length} species entries.`,
//         expected_species: expectedSpecies,
//       });
//     }

//     const incomingMap = new Map();
//     for (const x of trees) {
//       const sp = normalizeSpecies(x?.species);
//       const cnt = Number(x?.count);
//       if (!sp || Number.isNaN(cnt) || cnt < 0) {
//         await trx.rollback();
//         return res.status(400).json({ message: `Invalid species/count for one entry.` });
//       }
//       incomingMap.set(sp, cnt);
//     }

//     const missing = expectedSpecies.filter(s => !incomingMap.has(s));
//     const extras = Array.from(incomingMap.keys()).filter(s => !expectedSpecies.includes(s));

//     if (missing.length || extras.length) {
//       await trx.rollback();
//       return res.status(400).json({
//         message: 'Species mismatch. Submit exactly the assigned species list.',
//         expected_species: expectedSpecies,
//         missing,
//         extras,
//       });
//     }

//     // update counts
//     for (const row of existingTrees) {
//       const sp = normalizeSpecies(row.species);
//       row.count = incomingMap.get(sp);
//       await row.save({ transaction: trx });
//     }

//     plot.status = 'completed';
//     plot.completed_at = new Date();
//     plot.updated_at = new Date();
//     await plot.save({ transaction: trx });

//     await trx.commit();
//     return res.status(200).json({ message: 'Task completed successfully', plot_id: plot.plot_id });
//   } catch (err) {
//     await trx.rollback();
//     console.error('Error completing plot:', err);
//     return res.status(500).json({ message: 'Internal server error: ' + err.message });
//   }
// };

// // ---------- PUT /plots/:id ----------
// export const updatePlot = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { plot_name, boundary, user_assigned, status } = req.body;

//     const plot = await Plot.findByPk(id);
//     if (!plot) return res.status(404).json({ message: 'Plot not found' });

//     if (plot_name !== undefined) plot.plot_name = plot_name;
//     if (user_assigned !== undefined) plot.user_assigned = user_assigned;
//     if (status !== undefined) plot.status = status;

//     if (boundary) {
//       if (!ensureGeoJsonPolygon(boundary)) {
//         return res.status(400).json({ message: 'Invalid GeoJSON Polygon boundary format' });
//       }
//       plot.boundary = Sequelize.fn('ST_GeomFromGeoJSON', JSON.stringify(boundary));
//     }

//     plot.updated_at = new Date();
//     await plot.save();

//     res.status(200).json(plot);
//   } catch (err) {
//     console.error('Error updating plot:', err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

// // ---------- DELETE /plots/:id ----------
// export const deletePlot = async (req, res) => {
//   const trx = await Plot.sequelize.transaction();
//   try {
//     const { id } = req.params;

//     const plot = await Plot.findByPk(id, { transaction: trx, lock: trx.LOCK.UPDATE });
//     if (!plot) {
//       await trx.rollback();
//       return res.status(404).json({ message: 'Plot not found' });
//     }

//     await Tree.destroy({ where: { plot_id: id }, transaction: trx });
//     await plot.destroy({ transaction: trx });

//     await trx.commit();
//     res.status(200).json({ message: 'Plot and its trees deleted successfully' });
//   } catch (err) {
//     await trx.rollback();
//     console.error('Error deleting plot:', err);
//     res.status(500).json({ message: 'Internal server error: ' + err.message });
//   }
// };

// export const getSpeciesList = async (req, res) => {
//   try {
//     const rows = await Tree.findAll({
//       attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('species')), 'species']],
//       order: [['species', 'ASC']],
//       raw: true
//     });

//     res.json(rows.map(r => r.species));
//   } catch (e) {
//     res.status(500).json({ message: e.message });
//   }
// };
// export default {
//     getAllPlots,
//     getPlotById,
//     createPlot,
//     updatePlot,
//     deletePlot,
//     assignPlot,     // ✅ add
//     completePlot,   // ✅ add
//     getSpeciesList
// };
// new modify
// controllers/plotController.js
import Plot from '../models/plotModel.js';
import Tree from '../models/treeModel.js';
import { Sequelize } from 'sequelize';

// ✅ relationships (define once)
Plot.hasMany(Tree, { foreignKey: 'plot_id' });
Tree.belongsTo(Plot, { foreignKey: 'plot_id' });

// ---------- helpers ----------
const normalizeSpecies = (s) => String(s || '').trim().toUpperCase();

const ensureGeoJsonPolygon = (boundary) => {
  if (!boundary || boundary.type !== 'Polygon' || !Array.isArray(boundary.coordinates)) {
    return false;
  }
  if (!Array.isArray(boundary.coordinates[0]) || boundary.coordinates[0].length < 4) {
    // polygon ring should be closed => at least 4 points
    return false;
  }
  return true;
};

// ✅ CHANGED: now supports assigned_count
const uniqueSpeciesList = (trees = []) => {
  const map = new Map();

  for (const t of trees) {
    const sp = normalizeSpecies(t?.species);
    if (!sp) continue;

    // ✅ assigned_count support + backward compatibility
    const assigned =
      Number.isFinite(Number(t?.assigned_count)) ? Number(t.assigned_count)
      : Number.isFinite(Number(t?.assignedCount)) ? Number(t.assignedCount)
      : Number.isFinite(Number(t?.count)) ? Number(t.count) // if old client sends count, treat as assigned_count
      : 0;

    // ✅ count (actual field work count) — normally 0 at creation
    const cnt = Number.isFinite(Number(t?.count)) ? Number(t.count) : 0;

    if (!map.has(sp)) {
      map.set(sp, { species: sp, assigned_count: assigned, count: cnt });
    } else {
      const prev = map.get(sp);
      prev.assigned_count += assigned;
      prev.count += cnt;
      map.set(sp, prev);
    }
  }

  return Array.from(map.values());
};

// ---------- GET /plots?assigned_to=Ali&status=assigned ----------
export const getAllPlots = async (req, res) => {
  try {
    const { assigned_to, status } = req.query;

    const where = {};
    if (assigned_to) where.user_assigned = assigned_to;
    if (status) where.status = status;

    const plots = await Plot.findAll({
      where,
      include: [{ model: Tree, required: false }],
      order: [['created_at', 'DESC']],
    });

    const data = plots.map(p => {
      const json = p.toJSON();
      const trees = json.Trees || [];
      return {
        ...json,
        species_count: trees.length,
        species_list: trees.map(t => t.species),
        total_tree_count: trees.reduce((sum, t) => sum + (Number(t.count) || 0), 0),
      };
    });

    res.status(200).json(data);
  } catch (err) {
    console.error('Error fetching plots:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// ---------- GET /plots/:id ----------
export const getPlotById = async (req, res) => {
  try {
    const { id } = req.params;

    const plot = await Plot.findByPk(id, {
      include: [{ model: Tree, required: false }],
      attributes: {
        include: [
          [Sequelize.fn('ST_AsGeoJSON', Sequelize.col('boundary')), 'boundary_geojson'],
        ],
      },
    });

    if (!plot) return res.status(404).json({ message: 'Plot not found' });

    const json = plot.toJSON();
    const trees = json.Trees || [];

    // ✅ boundary_geojson is a string -> convert to object
    const boundary = json.boundary_geojson ? JSON.parse(json.boundary_geojson) : null;

    // Remove helper field
    delete json.boundary_geojson;

    return res.status(200).json({
      ...json,
      boundary, // ✅ always GeoJSON object now
      species_count: trees.length,
      species_list: trees.map((t) => t.species),
      total_tree_count: trees.reduce((sum, t) => sum + (Number(t.count) || 0), 0),
    });
  } catch (err) {
    console.error('Error fetching plot:', err);
    return res.status(500).json({ message: 'Internal server error: ' + err.message });
  }
};



// ---------- POST /plots ----------
// Admin create plot + assign + species list (count default 0)
// body:
// {
//   plot_name, boundary, assigned_to, trees:[{species:"MANGO"},{species:"NEEM"}]
// }
export const createPlot = async (req, res) => {
  const trx = await Plot.sequelize.transaction();
  try {
    const { plot_name, boundary, assigned_to, trees } = req.body;

    if (!plot_name) {
      await trx.rollback();
      return res.status(400).json({ message: 'plot_name is required' });
    }

    if (!ensureGeoJsonPolygon(boundary)) {
      await trx.rollback();
      return res.status(400).json({ message: 'Invalid GeoJSON Polygon boundary format' });
    }

    // create plot
    const plot = await Plot.create({
      plot_name,
      boundary: Sequelize.fn('ST_GeomFromGeoJSON', JSON.stringify(boundary)),
      user_assigned: assigned_to || null,
      status: assigned_to ? 'assigned' : 'draft',
      assigned_at: assigned_to ? new Date() : null,
      created_at: new Date(),
      updated_at: new Date(),
    }, { transaction: trx });

    // create species list (if provided)
    const uniqueTrees = uniqueSpeciesList(trees);

    if (uniqueTrees.length > 0) {
      // ✅ CHANGED: save assigned_count + keep count = 0 at creation
      const rows = uniqueTrees.map(t => ({
        plot_id: plot.plot_id,
        species: t.species,
        assigned_count: Number.isFinite(Number(t.assigned_count)) ? Number(t.assigned_count) : 0,
        count: 0,
      }));

      await Tree.bulkCreate(rows, { transaction: trx });
    }

    await trx.commit();
    return res.status(201).json({
      message: 'Plot created successfully',
      plot_id: plot.plot_id,
      status: plot.status,
    });
  } catch (err) {
    await trx.rollback();
    console.error('Error creating plot:', err);
    return res.status(500).json({ message: 'Internal server error: ' + err.message });
  }
};

// ---------- PUT /plots/:id/assign ----------
// body:
// { assigned_to:"Ali", trees:[{species:"MANGO"},{species:"NEEM"}] }
export const assignPlot = async (req, res) => {
  const trx = await Plot.sequelize.transaction();
  try {
    const { id } = req.params;
    const { assigned_to, trees } = req.body;

    if (!assigned_to) {
      await trx.rollback();
      return res.status(400).json({ message: 'assigned_to is required' });
    }

    const plot = await Plot.findByPk(id, { transaction: trx, lock: trx.LOCK.UPDATE });
    if (!plot) {
      await trx.rollback();
      return res.status(404).json({ message: 'Plot not found' });
    }

    plot.user_assigned = assigned_to;
    plot.status = 'assigned';
    plot.assigned_at = new Date();
    plot.updated_at = new Date();
    await plot.save({ transaction: trx });

    if (Array.isArray(trees)) {
      const uniqueTrees = uniqueSpeciesList(trees);

      // replace current trees (requirements list)
      await Tree.destroy({ where: { plot_id: id }, transaction: trx });

      if (uniqueTrees.length > 0) {
        // ✅ CHANGED: save assigned_count + keep count = 0
        await Tree.bulkCreate(
          uniqueTrees.map(t => ({
            plot_id: plot.plot_id,
            species: t.species,
            assigned_count: Number.isFinite(Number(t.assigned_count)) ? Number(t.assigned_count) : 0,
            count: 0,
          })),
          { transaction: trx }
        );
      }
    }

    await trx.commit();
    return res.status(200).json({ message: 'Plot assigned successfully', plot_id: plot.plot_id });
  } catch (err) {
    await trx.rollback();
    console.error('Error assigning plot:', err);
    return res.status(500).json({ message: 'Internal server error: ' + err.message });
  }
};

// ---------- PUT /plots/:id/complete ----------
// body:
// { trees:[{species:"MANGO",count:10},{species:"NEEM",count:5}] }
export const completePlot = async (req, res) => {
  const trx = await Plot.sequelize.transaction();
  try {
    const { id } = req.params;
    const { trees } = req.body;

    const plot = await Plot.findByPk(id, {
      include: [{ model: Tree, required: false }],
      transaction: trx,
      lock: trx.LOCK.UPDATE,
    });

    if (!plot) {
      await trx.rollback();
      return res.status(404).json({ message: 'Plot not found' });
    }

    if (plot.status !== 'assigned') {
      await trx.rollback();
      return res.status(400).json({ message: `Plot must be 'assigned' to complete. Current: ${plot.status}` });
    }

    const existingTrees = plot.Trees || [];
    const expectedSpecies = existingTrees.map(t => normalizeSpecies(t.species));

    if (!Array.isArray(trees)) {
      await trx.rollback();
      return res.status(400).json({ message: 'trees array is required' });
    }

    // must submit exact same count
    if (trees.length !== expectedSpecies.length) {
      await trx.rollback();
      return res.status(400).json({
        message: `You must submit exactly ${expectedSpecies.length} species entries.`,
        expected_species: expectedSpecies,
      });
    }

    const incomingMap = new Map();
    for (const x of trees) {
      const sp = normalizeSpecies(x?.species);
      const cnt = Number(x?.count);
      if (!sp || Number.isNaN(cnt) || cnt < 0) {
        await trx.rollback();
        return res.status(400).json({ message: `Invalid species/count for one entry.` });
      }
      incomingMap.set(sp, cnt);
    }

    const missing = expectedSpecies.filter(s => !incomingMap.has(s));
    const extras = Array.from(incomingMap.keys()).filter(s => !expectedSpecies.includes(s));

    if (missing.length || extras.length) {
      await trx.rollback();
      return res.status(400).json({
        message: 'Species mismatch. Submit exactly the assigned species list.',
        expected_species: expectedSpecies,
        missing,
        extras,
      });
    }

    // update counts
    for (const row of existingTrees) {
      const sp = normalizeSpecies(row.species);
      row.count = incomingMap.get(sp);
      await row.save({ transaction: trx });
    }

    plot.status = 'completed';
    plot.completed_at = new Date();
    plot.updated_at = new Date();
    await plot.save({ transaction: trx });

    await trx.commit();
    return res.status(200).json({ message: 'Task completed successfully', plot_id: plot.plot_id });
  } catch (err) {
    await trx.rollback();
    console.error('Error completing plot:', err);
    return res.status(500).json({ message: 'Internal server error: ' + err.message });
  }
};

// ---------- PUT /plots/:id ----------
export const updatePlot = async (req, res) => {
  try {
    const { id } = req.params;
    const { plot_name, boundary, user_assigned, status } = req.body;

    const plot = await Plot.findByPk(id);
    if (!plot) return res.status(404).json({ message: 'Plot not found' });

    if (plot_name !== undefined) plot.plot_name = plot_name;
    if (user_assigned !== undefined) plot.user_assigned = user_assigned;
    if (status !== undefined) plot.status = status;

    if (boundary) {
      if (!ensureGeoJsonPolygon(boundary)) {
        return res.status(400).json({ message: 'Invalid GeoJSON Polygon boundary format' });
      }
      plot.boundary = Sequelize.fn('ST_GeomFromGeoJSON', JSON.stringify(boundary));
    }

    plot.updated_at = new Date();
    await plot.save();

    res.status(200).json(plot);
  } catch (err) {
    console.error('Error updating plot:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// ---------- DELETE /plots/:id ----------
export const deletePlot = async (req, res) => {
  const trx = await Plot.sequelize.transaction();
  try {
    const { id } = req.params;

    const plot = await Plot.findByPk(id, { transaction: trx, lock: trx.LOCK.UPDATE });
    if (!plot) {
      await trx.rollback();
      return res.status(404).json({ message: 'Plot not found' });
    }

    await Tree.destroy({ where: { plot_id: id }, transaction: trx });
    await plot.destroy({ transaction: trx });

    await trx.commit();
    res.status(200).json({ message: 'Plot and its trees deleted successfully' });
  } catch (err) {
    await trx.rollback();
    console.error('Error deleting plot:', err);
    res.status(500).json({ message: 'Internal server error: ' + err.message });
  }
};

export const getSpeciesList = async (req, res) => {
  try {
    const rows = await Tree.findAll({
      attributes: [[Sequelize.fn('DISTINCT', Sequelize.col('species')), 'species']],
      order: [['species', 'ASC']],
      raw: true
    });

    res.json(rows.map(r => r.species));
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export default {
  getAllPlots,
  getPlotById,
  createPlot,
  updatePlot,
  deletePlot,
  assignPlot,     // ✅ add
  completePlot,   // ✅ add
  getSpeciesList
};
