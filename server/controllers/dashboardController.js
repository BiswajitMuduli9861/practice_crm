const Lead = require("../models/Lead");
const Customer = require("../models/Customer");
const Deal = require("../models/Deal");

const dealStages = ["New", "Contacted", "Qualified", "Proposal", "Negotiation", "Won", "Lost"];

const getDashboardSummary = async (req, res) => {
  try {
    const ownerFilter = { createdBy: req.user._id };
    const [totalLeads, totalCustomers, deals] = await Promise.all([
      Lead.countDocuments(ownerFilter),
      Customer.countDocuments(ownerFilter),
      Deal.find(ownerFilter).select("stage expectedRevenue")
    ]);

    const pipeline = dealStages.map((name) => ({
      name,
      count: deals.filter((deal) => deal.stage === name).length
    }));
    const totalDeals = deals.length;
    const openDeals = deals.filter(
      (deal) => deal.stage !== "Won" && deal.stage !== "Lost"
    ).length;
    const wonRevenue = deals
      .filter((deal) => deal.stage === "Won")
      .reduce((total, deal) => total + deal.expectedRevenue, 0);

    return res.status(200).json({
      success: true,
      message: "Dashboard summary fetched successfully",
      summary: {
        totalLeads,
        totalCustomers,
        totalDeals,
        openDeals,
        wonRevenue,
        pipeline: pipeline.map((stage) => ({
          ...stage,
          percentage: totalDeals === 0 ? 0 : Math.round((stage.count / totalDeals) * 100)
        }))
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard summary"
    });
  }
};

module.exports = { getDashboardSummary };
