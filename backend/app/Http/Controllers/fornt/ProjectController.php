<?php

namespace App\Http\Controllers\fornt;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function latestProjects(Request $request)
    {
        $project = Project::orderBy('created_at', 'desc')
            ->where('status', 1)
            ->limit($request->limit)
            ->get();

        return response()->json([
            'status' => true,
            'data' => $project,
        ]);
    }
    public function allProjects(Request $request)
    {
        $project = Project::orderBy('created_at', 'desc')
            ->where('status', 1)
            ->get();

        return response()->json([
            'status' => true,
            'data' => $project,
        ]);
    }
    public function single_project($id)
    {
        $project = Project::find($id);

        if ($project == null) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $project
        ]);
    }
}
