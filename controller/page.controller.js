module.exports.home = async (req,res) => {

    try {
        
        res.render("pages/home");

    } catch (error) {

        console.log(error);
        return false;
        
    }

}