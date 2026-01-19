// controllers/plotController.js
import Plot from '../models/plotModel.js'; // Add .js extension for ES modules
import { Sequelize } from 'sequelize'; // Import Sequelize
import Tree from '../models/treeModel.js'; // ✅ Import the Tree model


// Get all plots
Plot.hasMany(Tree, { foreignKey: 'plot_id' });
Tree.belongsTo(Plot, { foreignKey: 'plot_id' });

const getAllPlots = async (req, res) => {
    try {
        const plots = await Plot.findAll({
            include: [{
                model: Tree,
                required: false // returns plot even if it has no trees
            }],
            order: [['created_at', 'DESC']]
        });
        res.status(200).json(plots);
    } catch (err) {
        console.error('Error fetching plots:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Get a plot by ID
const getPlotById = async (req, res) => {
    const { id } = req.params;
    try {
        const plot = await Plot.findByPk(id);
        if (!plot) {
            return res.status(404).json({ message: 'Plot not found' });
        }
        res.status(200).json(plot);
    } catch (err) {
        console.error('Error fetching plot:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
};


// Create a new plot
// Create a new plot AND save trees
export const createPlot = async (req, res) => {
    try {
        // 1. Extract 'trees' and 'assigned_to' (mapped to user_assigned)
        const { plot_name, boundary, assigned_to, trees } = req.body;

        if (!boundary || !boundary.coordinates || !Array.isArray(boundary.coordinates)) {
            return res.status(400).json({ error: 'Invalid GeoJSON boundary format' });
        }

        // 2. Create the Plot
        const plot = await Plot.create({
            plot_name,
            boundary: Sequelize.fn('ST_GeomFromGeoJSON', JSON.stringify(boundary)),
            user_assigned: assigned_to, // Map 'assigned_to' from Flutter to 'user_assigned' in DB
        });

        // 3. If there are trees, save them linked to this plot
        if (trees && Array.isArray(trees) && trees.length > 0) {
            
            // Add the new plot_id to every tree object
            const treeData = trees.map(t => ({
                plot_id: plot.plot_id, // Get ID from the newly created plot
                species: t.species,
                count: t.count
            }));

            // Bulk create is faster than a loop
            await Tree.bulkCreate(treeData);
        }

        return res.status(201).json({ 
            message: 'Plot and trees created successfully', 
            plot_id: plot.plot_id 
        });

    } catch (error) {
        console.error('Error creating plot:', error);
        return res.status(500).json({ error: 'Error creating plot: ' + error.message });
    }
};

// Update a plot
const updatePlot = async (req, res) => {
    const { id } = req.params;
    const { plot_name, boundary, user_assigned } = req.body;

    try {
        const plot = await Plot.findByPk(id);
        if (!plot) {
            return res.status(404).json({ message: 'Plot not found' });
        }

        plot.plot_name = plot_name;
        plot.boundary = { type: 'Polygon', coordinates: boundary };
        plot.user_assigned = user_assigned;
        await plot.save();

        res.status(200).json(plot);
    } catch (err) {
        console.error('Error updating plot:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// ✅ UPDATED: Delete a plot AND its trees
const deletePlot = async (req, res) => {
    const { id } = req.params;

    try {
        // 1. Check if plot exists
        const plot = await Plot.findByPk(id);
        if (!plot) {
            return res.status(404).json({ message: 'Plot not found' });
        }

        // 2. DELETE TREES FIRST (Manually remove children)
        // This ensures we don't get a Foreign Key error
        await Tree.destroy({
            where: { plot_id: id }
        });

        // 3. DELETE THE PLOT
        await plot.destroy();

        res.status(200).json({ message: 'Plot and its tree inventory deleted successfully' });
    } catch (err) {
        console.error('Error deleting plot:', err);
        res.status(500).json({ message: 'Internal server error: ' + err.message });
    }
};

export default {
    getAllPlots,
    getPlotById,
    createPlot,
    updatePlot,
    deletePlot
};
