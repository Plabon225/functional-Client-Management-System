const ListService = async (
    pageNo,
    perPage,
    searchKeyword,
    searchArray,
    dataModel
) => {
    try {
        const skipRow = (pageNo - 1) * perPage;

        let searchQuery = {};

        if (searchKeyword && searchKeyword !== "0") {
            searchQuery = {
                $or: searchArray.map((field) => ({
                    [field]: {
                        $regex: searchKeyword,
                        $options: "i"
                    }
                }))
            };
        }

        const data = await dataModel.aggregate([
            ...(searchKeyword && searchKeyword !== "0"
                ? [{ $match: searchQuery }]
                : []),

            {
                $facet: {
                    Total: [
                        { $count: "count" }
                    ],
                    Rows: [
                        { $skip: skipRow },
                        { $limit: Number(perPage) }
                    ]
                }
            }
        ]);

        return {status: "success", total: data?.[0]?.Total?.[0]?.count || 0, data: data?.[0]?.Rows || []};

    } catch (error) {
        return {status: "fail", message: error.message};
    }
};

export default ListService;