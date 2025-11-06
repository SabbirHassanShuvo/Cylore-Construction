<?php

namespace App\Http\Controllers\fornt;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index()
    {
        $service = Service::where('status', 1)->orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $service
        ]);
    }

    // This method will return active service
    public function latestService(Request $request)
    {
        $service = Service::where('status', 1)
            ->take($request->get('limit'))
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'status' => true,
            'data' => $service
        ]);
    }

    public function single_service($id)
    {
        $service = Service::find($id);

        if ($service == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $service
        ]);
    }
}
