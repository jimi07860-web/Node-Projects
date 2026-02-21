const error_module= (err, req, res, next) => {
if(err.statuscode == 404)
    res.statuscode(404).json({"message" : err.message});
}

export default error_module;