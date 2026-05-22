const Deadline = require('../models/Deadline');

// Lấy tất cả deadline (có phân trang, tìm kiếm)
exports.getAll = async (req, res) => {
  try {
    const { sort = 'dueDate', priority, status, search, page = 1 } = req.query;
    const filter = { user: req.session.user.id };
    
    if (status) filter.status = status;
    else filter.status = { $ne: 'completed' };
    
    if (priority) filter.priority = priority;
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const limit = 5;
    const skip = (page - 1) * limit;
    
    let deadlines = await Deadline.find(filter)
      .sort({ dueDate: 1 })
      .skip(skip)
      .limit(limit);
    
    const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    if (sort === 'priority') {
      deadlines.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }
    
    const totalItems = await Deadline.countDocuments(filter);
    const totalPages = Math.ceil(totalItems / limit);
    
    res.render('deadlines/index', {
      deadlines,
      user: req.session.user,
      query: req.query,
      currentPage: parseInt(page),
      totalPages,
      totalItems
    });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Lỗi tải danh sách deadline');
    res.redirect('/deadlines');
  }
};

exports.getCreate = (req, res) => {
  res.render('deadlines/create', { user: req.session.user, error: null });
};

exports.postCreate = async (req, res) => {
  try {
    const { title, description, dueDate, priority, category } = req.body;
    
    if (!title || title.trim() === '') {
      req.flash('error', 'Tiêu đề không được để trống');
      return res.redirect('/deadlines/create');
    }
    if (!dueDate) {
      req.flash('error', 'Hạn chót không được để trống');
      return res.redirect('/deadlines/create');
    }
    const dueDateObj = new Date(dueDate);
    if (isNaN(dueDateObj.getTime())) {
      req.flash('error', 'Hạn chót không hợp lệ');
      return res.redirect('/deadlines/create');
    }
    
    await Deadline.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      dueDate: dueDateObj,
      priority: priority || 'medium',
      category: category || 'General',
      user: req.session.user.id
    });
    
    req.flash('success', 'Tạo deadline thành công!');
    res.redirect('/deadlines');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Lỗi tạo deadline: ' + err.message);
    res.redirect('/deadlines/create');
  }
};

exports.getEdit = async (req, res) => {
  const deadline = await Deadline.findOne({ _id: req.params.id, user: req.session.user.id });
  if (!deadline) {
    req.flash('error', 'Không tìm thấy deadline');
    return res.redirect('/deadlines');
  }
  res.render('deadlines/edit', { deadline, user: req.session.user, error: null });
};

exports.putEdit = async (req, res) => {
  try {
    const { title, description, dueDate, priority, status, category } = req.body;
    
    if (!title || title.trim() === '') {
      req.flash('error', 'Tiêu đề không được để trống');
      return res.redirect(`/deadlines/edit/${req.params.id}`);
    }
    if (!dueDate) {
      req.flash('error', 'Hạn chót không được để trống');
      return res.redirect(`/deadlines/edit/${req.params.id}`);
    }
    const dueDateObj = new Date(dueDate);
    if (isNaN(dueDateObj.getTime())) {
      req.flash('error', 'Hạn chót không hợp lệ');
      return res.redirect(`/deadlines/edit/${req.params.id}`);
    }
    
    await Deadline.findOneAndUpdate(
      { _id: req.params.id, user: req.session.user.id },
      {
        title: title.trim(),
        description: description ? description.trim() : '',
        dueDate: dueDateObj,
        priority,
        status,
        category
      }
    );
    req.flash('success', 'Cập nhật deadline thành công!');
    res.redirect('/deadlines');
  } catch (err) {
    req.flash('error', 'Lỗi cập nhật deadline');
    res.redirect(`/deadlines/edit/${req.params.id}`);
  }
};

exports.delete = async (req, res) => {
  try {
    await Deadline.findOneAndDelete({ _id: req.params.id, user: req.session.user.id });
    req.flash('success', 'Xóa deadline thành công!');
    res.redirect('/deadlines');
  } catch (err) {
    req.flash('error', 'Lỗi xóa deadline');
    res.redirect('/deadlines');
  }
};