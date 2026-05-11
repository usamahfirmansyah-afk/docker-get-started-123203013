const GREETING = 'Hello Usamah!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
