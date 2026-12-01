#include <mpi.h>
#include <stdio.h>

int main()
{
    int rank;
    int size;
    MPI_Init(NULL, NULL);
    MPI_Comm_rank(MPI_COMM_WORLD, &rank);
    MPI_Comm_size(MPI_COMM_WORLD, &size);

    int v = 0;
    int r = 0;

    if (rank == 0) {
        MPI_Ssend(&v, 1, MPI_INT, rank+1, 0, MPI_COMM_WORLD);
        MPI_Recv(&r, 1, MPI_INT, rank+1, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
    } else if (rank == 1) {
        MPI_Ssend(&v, 1, MPI_INT, rank-1, 0, MPI_COMM_WORLD);
        MPI_Recv(&r, 1, MPI_INT, rank-1, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
    }
    MPI_Barrier(MPI_COMM_WORLD);

    MPI_Finalize();
}
