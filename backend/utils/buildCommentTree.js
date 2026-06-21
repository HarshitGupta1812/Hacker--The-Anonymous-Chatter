function buildCommentTree(flatComments) {
    const map = {};
    const roots = [];

    flatComments.forEach( (c) => {
        map[c._id] = {...c.toObject?.() ?? c, replies: [] };
    });

    flatComments.forEach ( (c) => {
        if ( c.parentComment ) {
            map[c.parentComment]?.replies.push(map[c._id]);
        } else {
            roots.push ( map[c._id] );
        }
    });

    return roots;
}

module.exports = buildCommentTree;