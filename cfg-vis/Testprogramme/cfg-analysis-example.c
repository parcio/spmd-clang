#include <mpi.h>
#include <stddef.h>
#include <stdio.h>

int main(int argc, char **argv)
{
  int rank, size;

  MPI_Init(NULL, NULL);

  int x = 0;

  MPI_Comm_rank(MPI_COMM_WORLD, &rank);
  MPI_Comm_size(MPI_COMM_WORLD, &size);

  int y = rank;
  int z = rank + 2;

  x = rank + 1;

  if (rank == 0)
  {
    int value = 5000;
    MPI_Send(&value, 1, MPI_INT, rank+1, 0, MPI_COMM_WORLD);
  }
  else if (rank == 1)
  {
    int value = 0;
    MPI_Recv(&value, 1, MPI_INT, rank-1, 0, MPI_COMM_WORLD, MPI_STATUS_IGNORE);
    int y = x + 1;

    printf("Received value: %d\n", value);
  }

  MPI_Finalize();

  return 0;
}
