
const Project = require("../models/Project");

exports.getProjects = async (req,res)=>{
  const projects = await Project.find({owner:req.user.id});
  res.json(projects);
}

exports.createProject = async (req,res)=>{
  const project = new Project({...req.body, owner:req.user.id});
  await project.save();
  res.json(project);
}

exports.deleteProject = async (req,res)=>{
  await Project.findByIdAndDelete(req.params.id);
  res.json({message:"Project deleted"});
}
