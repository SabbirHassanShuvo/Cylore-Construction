<?php

namespace App\Http\Controllers\fornt;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    public function latestArticle(Request $request)
    {
        $article = Article::orderBy('created_at', 'desc')
            ->where('status', 1)
            ->limit($request->limit)
            ->get();

        return response()->json([
            'status' => true,
            'data' => $article,
        ]);
    }
    public function allArticle(Request $request)
    {
        $article = Article::orderBy('created_at', 'desc')
            ->where('status', 1)
            ->get();

        return response()->json([
            'status' => true,
            'data' => $article,
        ]);
    }
    public function single_aricle($id)
    {
        $articel = Article::find($id);

        if ($articel == null) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $articel
        ]);
    }
}
