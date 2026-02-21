
const validate_middleware= (user_vschema) => (req, res, next) => {

    const {error, value} = user_vschema.validate(req.body)
    console.log(error);
    console.log(value);
    if(error)
    {
        res.status(404).json({"message" : "invalid data"})
    }
    req.body= defaultValueSchemable;
    next();

}

export default validate_middleware;